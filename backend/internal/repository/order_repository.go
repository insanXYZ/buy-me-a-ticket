package repository

import (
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
