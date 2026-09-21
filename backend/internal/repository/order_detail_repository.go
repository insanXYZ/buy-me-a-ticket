package repository

import (
	"buymeaticket-backend/internal/entity"
	"context"

	"gorm.io/gorm"
)

type OrderDetailRepository struct {
	Repository[entity.OrderDetail]
}

func NewOrderDetailRepository(db *gorm.DB) *OrderDetailRepository {
	return &OrderDetailRepository{
		Repository[entity.OrderDetail]{
			db: db,
		},
	}
}

func (*OrderDetailRepository) WithTx(tx *gorm.DB) *OrderDetailRepository {
	return NewOrderDetailRepository(tx)
}

func (o *OrderDetailRepository) SumByTicketVariantID(ctx context.Context, ticketVariantID int) (int, error) {
	var total int

	err := o.db.WithContext(ctx).Model(&entity.OrderDetail{}).Select("SUM(quantity) as total").Where("ticket_variant_id = ?", ticketVariantID).Scan(&total).Error

	return total, err

}
