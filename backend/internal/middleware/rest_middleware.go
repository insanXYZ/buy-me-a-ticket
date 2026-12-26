package middleware

import (
	"os"

	"github.com/golang-jwt/jwt/v5"
	echojwt "github.com/labstack/echo-jwt/v5"
	"github.com/labstack/echo/v5"
)

var JWT = echojwt.WithConfig(echojwt.Config{
	SigningKey:    []byte(os.Getenv("JWT_SECRET")),
	SigningMethod: echojwt.AlgorithmHS256,
	TokenLookup:   "cookie:x-acc-token",
	SuccessHandler: func(c *echo.Context) error {
		claims := c.Get("user").(*jwt.Token).Claims.(jwt.MapClaims)
		c.Set("user", claims)
		return nil
	},
})
