package app

import (
	"buymeaticket-backend/internal/controllers"

	"github.com/labstack/echo/v5"
)

func NewRestHandler(e *echo.Echo, controller *controllers.WrapController) {

	e.POST("/payment/callback", controller.PaymentController.CallbackOrder)

}
