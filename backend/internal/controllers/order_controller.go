package controllers

import (
	"context"
	"net/http"

	"buymeaticket-backend/internal/dto"
	"buymeaticket-backend/internal/dto/converter"
	"buymeaticket-backend/internal/dto/message"
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/services"
	"buymeaticket-backend/internal/utils"

	"github.com/labstack/echo/v5"
)

type OrderController struct {
	orderService *services.OrderService
}

func NewOrderController(orderService *services.OrderService) *OrderController {
	return &OrderController{
		orderService: orderService,
	}
}

func (p *OrderController) CreateOrder(ctx context.Context, input model.CreateOrderInput) (*model.CreateOrderResponse, error) {
	claims, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return &model.CreateOrderResponse{
			Status:  false,
			Message: err.Error(),
		}, nil
	}

	snapResp, err := p.orderService.CreateOrderHandler(ctx, claims, &input)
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

func (p *OrderController) CallbackOrder(c *echo.Context) error {
	body := new(dto.CallbackSnapRequest)

	err := c.Bind(body)
	if err != nil {
		return err
	}

	err = p.orderService.CallbackOrderHandler(c.Request().Context(), body)
	if err != nil {
		return err
	}

	return c.NoContent(http.StatusOK)
}

func (p *OrderController) OrdersEo(ctx context.Context) ([]*model.Order, error) {
	claims, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return nil, err
	}

	orders, err := p.orderService.OrdersEoHandler(ctx, claims)
	if err != nil {
		return nil, err
	}

	resOrders := make([]*model.Order, len(orders))

	for i, order := range orders {
		resOrders[i] = converter.OrderEntityToGraphModel(&order)
	}

	return resOrders, nil
}
