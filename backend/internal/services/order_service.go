package services

import (
	"context"
	"errors"
	"fmt"
	"strings"

	"buymeaticket-backend/internal/dto"
	"buymeaticket-backend/internal/dto/message"
	"buymeaticket-backend/internal/entity"
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/repository"
	thirdparty "buymeaticket-backend/internal/third_party"

	"github.com/go-playground/validator/v10"
	"github.com/midtrans/midtrans-go"
	"github.com/midtrans/midtrans-go/snap"
	"gorm.io/gorm"
)

type OrderService struct {
	validator               *validator.Validate
	midtrans                *thirdparty.Midtrans
	userRepository          *repository.UserRepository
	orderRepository         *repository.OrderRepository
	orderDetailRepository   *repository.OrderDetailRepository
	ticketVariantRepository *repository.TicketVariantRepository
	ticketRepository        *repository.TicketRepository
}

func NewOrderService(validator *validator.Validate, midtrans *thirdparty.Midtrans, orderRepository *repository.OrderRepository, orderDetailRepository *repository.OrderDetailRepository, ticketVariantRepository *repository.TicketVariantRepository, ticketRepository *repository.TicketRepository, userRepository *repository.UserRepository) *OrderService {
	return &OrderService{
		validator:               validator,
		midtrans:                midtrans,
		userRepository:          userRepository,
		orderRepository:         orderRepository,
		orderDetailRepository:   orderDetailRepository,
		ticketVariantRepository: ticketVariantRepository,
		ticketRepository:        ticketRepository,
	}
}

func (p *OrderService) CreateOrderHandler(ctx context.Context, claims *dto.ClaimsJWT, input *model.CreateOrderInput) (*snap.Response, error) {
	err := p.validator.Struct(input)
	if err != nil {
		return nil, err
	}

	var snapReps *snap.Response

	err = p.orderRepository.Tx(ctx, func(tx *gorm.DB) error {
		u := p.userRepository.WithTx(tx)
		tv := p.ticketVariantRepository.WithTx(tx)
		od := p.orderDetailRepository.WithTx(tx)
		o := p.orderRepository.WithTx(tx)

		user, err := u.TakeByID(ctx, claims.Sub)
		if err != nil {
			return err
		}

		variant, err := tv.TakeByIDAndTicketIDWithLockUpdate(ctx, input.TicketVariantID, input.TicketID)
		if err != nil {
			return err
		}

		totalBuying, err := od.SumByTicketVariantID(ctx, input.TicketVariantID)
		if err != nil {
			return err
		}

		totalAvailable := variant.Quota - totalBuying

		if input.Quantity > totalAvailable {
			return errors.New(message.ErrOrderTicketLimitQuantity)
		}

		newOrder := &entity.Order{
			Status:   entity.PendingOrder,
			UserID:   claims.Sub,
			TicketID: input.TicketID,
		}

		err = o.Create(ctx, newOrder)
		if err != nil {
			return err
		}

		newOrderDetail := &entity.OrderDetail{
			TicketVariantID: input.TicketVariantID,
			Quantity:        input.Quantity,
			OrderID:         newOrder.ID,
			Price:           variant.Price,
			Total:           variant.Price * input.Quantity,
		}

		err = od.Create(ctx, newOrderDetail)
		if err != nil {
			return err
		}

		midtransReq := &snap.Request{
			TransactionDetails: midtrans.TransactionDetails{
				OrderID:  fmt.Sprintf("order-%v", newOrder.ID),
				GrossAmt: int64(newOrderDetail.Total),
			},
			CreditCard: &snap.CreditCardDetails{
				Secure: true,
			},
			CustomerDetail: &midtrans.CustomerDetails{
				FName: user.Name,
				Email: user.Email,
				Phone: user.PhoneNumber,
				ShipAddr: &midtrans.CustomerAddress{
					FName:   user.Name,
					Phone:   user.PhoneNumber,
					Address: user.Email,
				},
			},
		}

		snapReps, err = p.midtrans.CreateTransaction(midtransReq)
		return err
	})

	return snapReps, err
}

func (p *OrderService) CallbackOrderHandler(ctx context.Context, input *dto.CallbackSnapRequest) error {
	err := p.validator.Struct(input)
	if err != nil {
		return err
	}

	if !p.midtrans.IsVerifyingSignKey(input.OrderID, input.StatusCode, input.GrossAmount, input.SignatureKey) {
		return errors.New(message.ErrInvalidVerifyingSignKeyMidtrans)
	}

	err = p.orderRepository.Tx(ctx, func(tx *gorm.DB) error {
		o := p.orderRepository.WithTx(tx)

		splitOrderID := strings.Split(input.OrderID, "-")
		orderID := splitOrderID[1]

		order, err := o.TakeByID(ctx, orderID)
		if err != nil {
			return err
		}

		var status entity.OrderStatus

		if input.TransactionStatus == "capture" || input.TransactionStatus == "settlement" {
			status = entity.SuccessOrder
		} else {
			status = entity.FailedOrder
		}

		order.Status = status

		return p.orderRepository.Save(ctx, order)
	})

	return err
}

func (p *OrderService) OrdersEoHandler(ctx context.Context, claims *dto.ClaimsJWT) ([]entity.Order, error) {
	return p.orderRepository.FindOrdersEo(ctx, claims.Sub)
}

func (p *OrderService) OrdersAdminHandler(ctx context.Context) ([]entity.Order, error) {
	return p.orderRepository.FindOrdersAdmin(ctx)
}
