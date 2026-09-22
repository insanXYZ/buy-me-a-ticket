package controllers

import (
	"buymeaticket-backend/internal/dto"
	"buymeaticket-backend/internal/dto/message"
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/services"
	"buymeaticket-backend/internal/utils"
	"context"
	"net/http"

	"github.com/labstack/echo/v5"
)

type PaymentController struct {
	paymentService *services.PaymentService
}

func NewPaymentController(paymentService *services.PaymentService) *PaymentController {
	return &PaymentController{
		paymentService: paymentService,
	}
}

func (p *PaymentController) CreateOrder(ctx context.Context, input model.CreateOrderInput) (*model.CreateOrderResponse, error) {
	claims, err := utils.GetUserCtx(ctx)
	if err != nil {
		return &model.CreateOrderResponse{
			Status:  false,
			Message: err.Error(),
		}, nil
	}

	snapResp, err := p.paymentService.CreateOrderHandler(ctx, claims, &input)
	if err != nil {
		return &model.CreateOrderResponse{
			Status:  false,
			Message: err.Error(),
		}, nil
	}

	return &model.CreateOrderResponse{
		Status:  true,
		Message: message.SuccessCreateOrder,
		Data: &model.MidtransSnapResponse{
			Token:       snapResp.Token,
			RedirectURL: snapResp.RedirectURL,
		},
	}, nil
}

func (p *PaymentController) CallbackOrder(c *echo.Context) error {
	body := new(dto.CallbackSnapRequest)

	err := c.Bind(body)
	if err != nil {
		return err
	}

	err = p.paymentService.CallbackOrderHandler(c.Request().Context(), body)
	if err != nil {
		return err
	}

	return c.NoContent(http.StatusOK)
}
