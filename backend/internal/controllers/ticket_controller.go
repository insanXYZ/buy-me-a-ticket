package controllers

import (
	"context"
	"fmt"

	"buymeaticket-backend/internal/dto"
	"buymeaticket-backend/internal/dto/converter"
	"buymeaticket-backend/internal/dto/message"
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/services"
	"buymeaticket-backend/internal/utils"

	"github.com/labstack/echo/v5"
)

type TicketController struct {
	ticketService *services.TicketService
}

func NewTicketController(ticketService *services.TicketService) *TicketController {
	return &TicketController{
		ticketService: ticketService,
	}
}

func (t *TicketController) CreateTicketCategory(ctx context.Context, input model.CreateTicketCategoryInput) (*model.CreateTicketCategoryResponse, error) {
	err := t.ticketService.CreateTicketCategoryHandler(ctx, &input)
	if err != nil {
		return &model.CreateTicketCategoryResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	return &model.CreateTicketCategoryResponse{
		Success: true,
		Message: message.SuccessCreateTicketCategory,
	}, nil
}

func (t *TicketController) UpdateTicketCategory(ctx context.Context, input model.UpdateTicketCategoryInput, ticketCategoryID int) (*model.UpdateTicketCategoryResponse, error) {
	err := t.ticketService.UpdateTicketCategoryHandler(ctx, &input, ticketCategoryID)
	if err != nil {
		return &model.UpdateTicketCategoryResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	return &model.UpdateTicketCategoryResponse{
		Success: true,
		Message: message.SuccessUpdateTicketCategory,
	}, nil
}

func (t *TicketController) DeleteTicketCategory(ctx context.Context, ticketCategoryID int) (*model.DeleteTicketCategoryResponse, error) {
	err := t.ticketService.DeleteTicketCategoryHandler(ctx, ticketCategoryID)
	if err != nil {
		return &model.DeleteTicketCategoryResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	return &model.DeleteTicketCategoryResponse{
		Success: true,
		Message: message.SuccessDeleteTicketCategory,
	}, nil
}

func (t *TicketController) CreateTicket(ctx context.Context, input model.CreateTicketInput) (*model.CreateTicketResponse, error) {
	claims, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return &model.CreateTicketResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	err = t.ticketService.CreateTicketHandler(ctx, claims, &input)
	if err != nil {
		return &model.CreateTicketResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	return &model.CreateTicketResponse{
		Success: true,
		Message: message.SuccessCreateTicket,
	}, nil
}

func (t *TicketController) UpdateTicket(ctx context.Context, input model.UpdateTicketInput, ticketID int) (*model.UpdateTicketResponse, error) {
	claims, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return &model.UpdateTicketResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	err = t.ticketService.UpdateTicketHandler(ctx, claims, ticketID, &input)
	if err != nil {
		return &model.UpdateTicketResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	return &model.UpdateTicketResponse{
		Success: true,
		Message: message.SuccessUpdateTicket,
	}, nil
}

func (t *TicketController) DeleteTicket(ctx context.Context, ticketID int) (*model.DeleteTicketResponse, error) {
	claims, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return &model.DeleteTicketResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	err = t.ticketService.DeleteTicketHandler(ctx, claims, ticketID)
	if err != nil {
		return &model.DeleteTicketResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	return &model.DeleteTicketResponse{
		Success: true,
		Message: message.SuccessDeleteTicket,
	}, nil
}

func (t *TicketController) TicketsEo(ctx context.Context) (*model.TicketsEOResponse, error) {
	claims, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return nil, err
	}

	tickets, err := t.ticketService.TicketsEoHandler(ctx, claims)
	if err != nil {
		return nil, err
	}

	resTickets := make([]*model.Ticket, len(tickets))

	for i, ticket := range tickets {
		resTickets[i] = converter.TicketEntityToModelGraph(&ticket)
	}

	return &model.TicketsEOResponse{
		Success: true,
		Message: message.SuccessRetrieveTickets,
		Data:    resTickets,
	}, nil
}

func (t *TicketController) Tickets(ctx context.Context) (*model.TicketsResponse, error) {
	tickets, err := t.ticketService.RetrieveTicketsHandler(ctx)
	if err != nil {
		return nil, err
	}

	resTickets := make([]*model.Ticket, len(tickets))

	for i, ticket := range tickets {
		resTickets[i] = converter.TicketEntityToModelGraph(&ticket)
	}

	return &model.TicketsResponse{
		Success: true,
		Message: message.SuccessRetrieveTickets,
		Data:    resTickets,
	}, nil
}

func (t *TicketController) Ticket(ctx context.Context, slug string) (*model.TicketResponse, error) {
	ticket, err := t.ticketService.RetrieveTicketWithSlugHandler(ctx, slug)
	if err != nil {
		return nil, err
	}

	modelTicket := converter.TicketEntityToModelGraph(&ticket)

	return &model.TicketResponse{
		Success: true,
		Message: message.SuccessRetrieveTicket,
		Data:    modelTicket,
	}, nil
}

func (t *TicketController) TicketSearch(ctx context.Context, search string) (*model.TicketsResponse, error) {
	tickets, err := t.ticketService.SerachTicketsHandler(ctx, search)
	if err != nil {
		return nil, err
	}

	resTickets := make([]*model.Ticket, len(tickets))

	for i, ticket := range tickets {
		resTickets[i] = converter.TicketEntityToModelGraph(&ticket)
	}

	return &model.TicketsResponse{
		Success: true,
		Message: message.SuccessRetrieveTickets,
		Data:    resTickets,
	}, nil
}

func (t *TicketController) UploadTicketBanner(ctx *echo.Context) error {
	fileHeader, err := ctx.FormFile("ticket_banner")
	if err != nil {
		fmt.Println("error 1", err)
		return err
	}

	path, err := t.ticketService.UploadTicketBannerHandler(ctx.Request().Context(), fileHeader)
	if err != nil {

		fmt.Println("error 2", err)
		return err
	}

	return utils.Rest.SuccessResponse(ctx, message.SuccessUploadTicketBanner, dto.SuccessUploadTicketBanner{
		Filepath: path,
	})
}

func (t *TicketController) TicketCategories(ctx context.Context) (*model.TicketCategoriesResponse, error) {
	ticketCategories, err := t.ticketService.TicketCategoriesHandler(ctx)
	if err != nil {
		return nil, err
	}

	resTicketCategories := make([]*model.ItemTicketCategoriesResponse, len(ticketCategories))

	for i, ticketCategory := range ticketCategories {
		resTicketCategories[i] = &model.ItemTicketCategoriesResponse{
			ID:              ticketCategory.ID,
			Name:            ticketCategory.Name,
			NumberOfTickets: ticketCategory.NumberOfTickets,
			CreatedAt:       ticketCategory.CreatedAt.String(),
		}
	}

	return &model.TicketCategoriesResponse{
		Success: true,
		Message: message.SuccessRetrieveCategories,
		Data:    resTicketCategories,
	}, nil
}

func (t *TicketController) TicketsAdmin(ctx context.Context) (*model.TicketsAdminResponse, error) {
	return nil, nil
}

func (t *TicketController) TicketApprovalsAdmin(ctx context.Context) (*model.TicketApprovalsAdminResponse, error) {
	ticketApprovals, err := t.ticketService.TicketApprovalsAdminHandler(ctx)
	if err != nil {
		return nil, err
	}

	resTicketApprovals := make([]*model.TicketApproval, len(ticketApprovals))

	for i, ticketApproval := range ticketApprovals {
		resTicketApprovals[i] = converter.TicketApprovalEntityToModelGraph(&ticketApproval)
	}

	return &model.TicketApprovalsAdminResponse{
		Success: true,
		Message: message.SuccessRetrieveTicketApprovals,
		Data:    resTicketApprovals,
	}, nil
}

func (t *TicketController) ReviewTicketApproval(ctx context.Context, ticketApprovalID int, input model.ReviewTicketApprovalInput) (*model.ReviewTicketApprovalResponse, error) {
	claims, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return nil, err
	}

	err = t.ticketService.ReviewTicketApprovalAdminHandler(ctx, claims, ticketApprovalID, &input)
	if err != nil {
		return nil, err
	}

	return &model.ReviewTicketApprovalResponse{}, nil
}
