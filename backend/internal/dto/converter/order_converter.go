package converter

import (
	"buymeaticket-backend/internal/entity"
	"buymeaticket-backend/internal/graph/model"
)

func OrderEntityToGraphModel(o *entity.Order) *model.Order {
	if o == nil {
		return nil
	}

	order := &model.Order{
		ID:          o.ID,
		Status:      string(o.Status),
		CreatedAt:   o.CreatedAt,
		OrderDetail: OrderDetailEntityToGraphmodel(o.OrderDetail),
		User:        UserEntityToModelGraph(o.User),
	}

	return order
}

func OrderDetailEntityToGraphmodel(od *entity.OrderDetail) *model.OrderDetail {
	if od == nil {
		return nil
	}

	orderDetail := &model.OrderDetail{
		ID:            od.ID,
		Quantity:      od.Quantity,
		Price:         od.Price,
		Total:         od.Total,
		TicketVariant: TicketVariantEntitytoModelGraph(od.TicketVariant),
	}

	return orderDetail
}
