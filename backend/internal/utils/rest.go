package utils

import (
	"buymeaticket-backend/internal/dto"

	"github.com/labstack/echo/v5"
)

var Rest restUtil

type restUtil struct{}

func (restUtil) SuccessResponse(c *echo.Context, message string, data any, status ...int) error {
	if len(status) == 0 {
		status = []int{200}
	}
	return c.JSON(status[0], &dto.BaseResponse{
		Data:    data,
		Message: message,
	})
}

func (restUtil) ErrorResponse(c *echo.Context, message string, status ...int) error {
	if len(status) == 0 {
		status = []int{400}
	}
	return c.JSON(status[0], &dto.BaseResponse{
		Message: message,
	})
}
