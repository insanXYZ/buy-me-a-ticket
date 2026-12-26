package app

import (
	"buymeaticket-backend/internal/controllers"
	"buymeaticket-backend/internal/middleware"

	"github.com/labstack/echo/v5"
)

func NewRestHandler(e *echo.Echo, controller *controllers.WrapController) {
	e.POST("/payment/callback", controller.OrderController.CallbackOrder)
	e.POST("/upload/ticket", controller.TicketController.UploadTicketBanner, middleware.JWT)
}
