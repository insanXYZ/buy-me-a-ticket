package repository

import (
	"context"

	"buymeaticket-backend/internal/entity"

	"gorm.io/gorm"
)

type TicketCategoryRepository struct {
	Repository[entity.TicketCategory]
}

func NewTicketCategoryRepository(db *gorm.DB) *TicketCategoryRepository {
	return &TicketCategoryRepository{
		Repository[entity.TicketCategory]{
			db: db,
		},
	}
}

func (t *TicketCategoryRepository) WithTx(tx *gorm.DB) *TicketCategoryRepository {
	return NewTicketCategoryRepository(tx)
}

func (t *TicketCategoryRepository) TakeByName(ctx context.Context, name string) (*entity.TicketCategory, error) {
	dst := new(entity.TicketCategory)
	err := t.db.WithContext(ctx).Take(dst, "name = ?", name).Error
	return dst, err
}

func (t *TicketCategoryRepository) FindAllWithNumberOfTickets(ctx context.Context) ([]entity.TicketCategoryWithNumberOfTickets, error) {
	dst := []entity.TicketCategoryWithNumberOfTickets{}

	err := t.db.WithContext(ctx).Model(&entity.TicketCategory{}).
		Select("ticket_categories.*, COUNT(t.id) as number_of_tickets").
		Joins("LEFT JOIN tickets t ON t.ticket_category_id = ticket_categories.id").
		Group("ticket_categories.id").
		Scan(&dst).Error

	return dst, err
}
