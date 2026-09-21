package repository

import (
	"buymeaticket-backend/internal/entity"

	"gorm.io/gorm"
)

type OrderBuyerRepository struct {
	Repository[entity.OrderBuyer]
}

func NewOrderBuyerRepository(db *gorm.DB) *OrderBuyerRepository {
	return &OrderBuyerRepository{
		Repository[entity.OrderBuyer]{
			db: db,
		},
	}
}

func (*OrderBuyerRepository) WithTx(tx *gorm.DB) *OrderBuyerRepository {
	return NewOrderBuyerRepository(tx)
}
