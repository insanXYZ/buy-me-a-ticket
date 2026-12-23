package repository

import (
	"context"

	"buymeaticket-backend/internal/entity"

	"gorm.io/gorm"
)

type TicketApprovalRepository struct {
	Repository[entity.TicketApproval]
}

func NewTicketApprovalRepository(db *gorm.DB) *TicketApprovalRepository {
	return &TicketApprovalRepository{
		Repository[entity.TicketApproval]{
			db: db,
		},
	}
}

func (t *TicketApprovalRepository) WithTx(tx *gorm.DB) *TicketApprovalRepository {
	return NewTicketApprovalRepository(tx)
}

func (t *TicketApprovalRepository) FindAllWithTicket(ctx context.Context) ([]entity.TicketApproval, error) {
	dst := []entity.TicketApproval{}

	err := t.db.WithContext(ctx).Preload("Ticket").Order("created_at DESC").Find(&dst).Error

	return dst, err
}
