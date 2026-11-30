package middleware

import (
	"context"

	"buymeaticket-backend/configs"
	"buymeaticket-backend/internal/dto"
	"buymeaticket-backend/internal/utils"

	"github.com/labstack/echo/v5"
)

func BaseGraphMiddleware(next echo.HandlerFunc) echo.HandlerFunc {
	return func(c *echo.Context) error {
		ctx := c.Request().Context()

		writer := c.Response()

		ctx = context.WithValue(ctx, configs.CtxWriterKey, writer)

		c.SetRequest(c.Request().WithContext(ctx))

		jwtKey, err := c.Cookie(dto.HeaderJWTKey)
		if err != nil {
			return next(c)
		}

		claims, err := utils.JWT.Parsing(jwtKey.Value)
		if err != nil {
			return next(c)
		}

		ctx = context.WithValue(ctx, configs.CtxUserKey, claims)
		c.SetRequest(c.Request().WithContext(ctx))

		return next(c)
	}
}
