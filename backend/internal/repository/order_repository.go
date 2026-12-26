package repository

import (
	"context"

	"buymeaticket-backend/internal/entity"

	"gorm.io/gorm"
)

type OrderRepository struct {
	Repository[entity.Order]
}

func NewOrderRepository(db *gorm.DB) *OrderRepository {
	return &OrderRepository{
		Repository[entity.Order]{
			db: db,
		},
	}
}

func (*OrderRepository) WithTx(tx *gorm.DB) *OrderRepository {
	return NewOrderRepository(tx)
}

func (o *OrderRepository) FindOrdersEo(ctx context.Context, userID int) ([]entity.Order, error) {
	dst := []entity.Order{}

	err := o.db.WithContext(ctx).Preload("OrderDetail").Joins("JOIN tickets t on t.id = orders.ticket_id").Where("tickets.user_id = ?", userID).Find(&dst).Error

	return dst, err
}

func (o *OrderRepository) FindOrdersAdmin(ctx context.Context) ([]entity.Order, error) {
	dst := []entity.Order{}
	err := o.db.WithContext(ctx).Preload("User").Preload("Ticket").Preload("OrderDetail.TicketVariant").Find(&dst).Error

	return dst, err
}
