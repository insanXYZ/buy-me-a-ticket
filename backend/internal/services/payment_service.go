package services

import (
	"buymeaticket-backend/internal/dto"
	"buymeaticket-backend/internal/dto/message"
	"buymeaticket-backend/internal/entity"
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/repository"
	thirdparty "buymeaticket-backend/internal/third_party"
	"context"
	"errors"
	"fmt"
	"strings"

	"github.com/go-playground/validator/v10"
	"github.com/midtrans/midtrans-go"
	"github.com/midtrans/midtrans-go/snap"
	"gorm.io/gorm"

	"golang.org/x/sync/errgroup"
)

type PaymentService struct {
	validator               *validator.Validate
	midtrans                *thirdparty.Midtrans
	userRepository          *repository.UserRepository
	orderRepository         *repository.OrderRepository
	orderDetailRepository   *repository.OrderDetailRepository
	orderBuyerRepository    *repository.OrderBuyerRepository
	ticketVariantRepository *repository.TicketVariantRepository
	ticketRepository        *repository.TicketRepository
}

func NewPaymentService(validator *validator.Validate, midtrans *thirdparty.Midtrans, orderRepository *repository.OrderRepository, orderDetailRepository *repository.OrderDetailRepository, orderBuyerRepository *repository.OrderBuyerRepository, ticketVariantRepository *repository.TicketVariantRepository, ticketRepository *repository.TicketRepository, userRepository *repository.UserRepository) *PaymentService {
	return &PaymentService{
		validator:               validator,
		midtrans:                midtrans,
		userRepository:          userRepository,
		orderRepository:         orderRepository,
		orderDetailRepository:   orderDetailRepository,
		orderBuyerRepository:    orderBuyerRepository,
		ticketVariantRepository: ticketVariantRepository,
		ticketRepository:        ticketRepository,
	}
}

func (p *PaymentService) CreateOrderHandler(ctx context.Context, claims *dto.ClaimsJWT, input *model.CreateOrderInput) (*snap.Response, error) {
	err := p.validator.Struct(input)
	if err != nil {
		return nil, err
	}

	var snapReps *snap.Response

	err = p.orderRepository.Tx(ctx, func(tx *gorm.DB) error {
		u := p.userRepository.WithTx(tx)
		tv := p.ticketVariantRepository.WithTx(tx)
		ob := p.orderBuyerRepository.WithTx(tx)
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
			Status:   entity.PENDING,
			UserID:   claims.Sub,
			TicketID: input.TicketID,
		}

		err = o.Create(ctx, newOrder)
		if err != nil {
			return err
		}

		newOrderBuyer := &entity.OrderBuyer{
			UserID:      claims.Sub,
			PhoneNumber: input.PhoneNumber,
			Email:       input.Email,
			Name:        input.Name,
			OrderID:     newOrder.ID,
		}

		newOrderDetail := &entity.OrderDetail{
			TicketVariantID: input.TicketVariantID,
			Quantity:        input.Quantity,
			OrderID:         newOrder.ID,
			Price:           variant.Price,
			Total:           variant.Price * input.Quantity,
		}

		group, gctx := errgroup.WithContext(ctx)

		group.Go(func() error {
			return ob.Create(gctx, newOrderBuyer)
		})

		group.Go(func() error {
			return od.Create(gctx, newOrderDetail)
		})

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
					FName:   input.Name,
					Phone:   input.PhoneNumber,
					Address: input.Email,
				},
			},
		}

		snapReps, err = p.midtrans.CreateTransaction(midtransReq)
		if err != nil {
			return err
		}
		return group.Wait()
	})

	return snapReps, err
}

func (p *PaymentService) CallbackOrderHandler(ctx context.Context, input *dto.CallbackSnapRequest) error {
	err := p.validator.Struct(input)
	if err != nil {
		return err
	}

	if !p.midtrans.IsVerifyingSignKey(input.OrderID, input.StatusCode, input.GrossAmount, input.SignatureKey) {
		return errors.New(message.ErrInvalidVerifyingSignKeyMidtrans)
	}

	err = p.orderRepository.Tx(ctx, func(tx *gorm.DB) error {
		o := p.orderRepository.WithTx(tx)

		splitOrderId := strings.Split(input.OrderID, "-")
		orderId := splitOrderId[1]

		order, err := o.TakeByID(ctx, orderId)
		if err != nil {
			return err
		}

		var status entity.OrderStatus

		if input.TransactionStatus == "capture" || input.TransactionStatus == "settlement" {
			status = entity.SUCCESS
		} else {
			status = entity.FAILED
		}

		order.Status = status

		return p.orderRepository.Save(ctx, order)
	})

	return err

}
