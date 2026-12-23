package repository

import (
	"buymeaticket-backend/internal/entity"

	"gorm.io/gorm"
)

type TicketApprovalHistoryRepository struct {
	Repository[entity.TicketApprovalHistory]
}

func NewTicketApprovalHistoryRepository(db *gorm.DB) *TicketApprovalHistoryRepository {
	return &TicketApprovalHistoryRepository{
		Repository[entity.TicketApprovalHistory]{
			db: db,
		},
	}
}

func (t *TicketApprovalHistoryRepository) WithTx(tx *gorm.DB) *TicketApprovalHistoryRepository {
	return NewTicketApprovalHistoryRepository(tx)
}
