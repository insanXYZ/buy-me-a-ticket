package controllers

import (
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/services"
	"context"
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
	return nil, nil
}
