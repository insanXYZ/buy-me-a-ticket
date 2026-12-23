package converter

import (
	"buymeaticket-backend/internal/entity"
	"buymeaticket-backend/internal/graph/model"
)

func TicketEntityToModelGraph(t *entity.Ticket) *model.Ticket {
	if t == nil {
		return nil
	}

	modelTicket := &model.Ticket{
		ID:             t.ID,
		TicketCategory: TicketCategoryEntityToModelGraph(t.TicketCategory),
		Organizer:      UserEntityToModelGraph(t.User),
		TicketDetail:   TicketDetailEntityToModelGraph(t.TicketDetail),
	}

	lTicketVariants := len(t.TicketVariants)

	if lTicketVariants != 0 {
		modelTicket.TicketVariants = make([]*model.TicketVariant, lTicketVariants)

		for i, ticketVariant := range t.TicketVariants {
			modelTicket.TicketVariants[i] = TicketVariantEntitytoModelGraph(&ticketVariant)
		}
	}

	return modelTicket
}

func TicketCategoryEntityToModelGraph(tc *entity.TicketCategory) *model.TicketCategory {
	if tc == nil {
		return nil
	}

	return &model.TicketCategory{
		ID:   tc.ID,
		Name: tc.Name,
	}
}

func TicketDetailEntityToModelGraph(td *entity.TicketDetail) *model.TicketDetail {
	if td == nil {
		return nil
	}

	return &model.TicketDetail{
		ID:               td.ID,
		Title:            td.Title,
		Slug:             td.Slug,
		Description:      td.Description,
		Location:         td.Location,
		EventDate:        td.EventDate,
		EventStartTime:   td.EventStartTime,
		EventEndTime:     td.EventEndTime,
		TermAndCondition: td.TermAndCondition,
		Image:            td.Image,
	}
}

func TicketVariantEntitytoModelGraph(tv *entity.TicketVariant) *model.TicketVariant {
	if tv == nil {
		return nil
	}

	return &model.TicketVariant{
		ID:     tv.ID,
		Name:   tv.Name,
		Price:  tv.Price,
		Perks:  tv.Perks,
		Quota:  tv.Quota,
		Active: tv.Active,
	}
}

func TicketApprovalEntityToModelGraph(ta *entity.TicketApproval) *model.TicketApproval {
	if ta == nil {
		return nil
	}

	return &model.TicketApproval{
		ID:        ta.ID,
		TicketID:  ta.TicketID,
		Status:    model.TicketApprovalStatus(ta.Status),
		CreatedAt: ta.CreatedAt,
		Ticket:    TicketEntityToModelGraph(ta.Ticket),
	}
}
