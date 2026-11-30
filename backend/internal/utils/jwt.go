package utils

import (
	"os"
	"time"

	"buymeaticket-backend/internal/dto"

	"github.com/golang-jwt/jwt/v5"
)

var JWT jwtUtil

func init() {
	JWT = jwtUtil{
		loginExp:   24 * time.Hour,
		refreshExp: 7 * 24 * time.Hour,
	}
}

type jwtUtil struct {
	loginExp   time.Duration
	refreshExp time.Duration
}

func (j jwtUtil) SignedLogin(claims dto.ClaimsJWT) (string, error) {
	var signedLogin string

	secret := []byte(os.Getenv("JWT_SECRET"))

	loginClaims := jwt.MapClaims{
		"exp":  j.loginExp,
		"role": claims.Role,
		"sub":  claims.Sub,
	}

	loginToken := jwt.NewWithClaims(jwt.SigningMethodHS256, loginClaims)

	signedLogin, err := loginToken.SignedString(secret)
	if err != nil {
		return signedLogin, err
	}

	return signedLogin, nil
}

func (jwtUtil) Parsing(token string) (*dto.ClaimsJWT, error) {
	parsed, err := jwt.Parse(token, func(t *jwt.Token) (any, error) {
		return []byte(os.Getenv("JWT_SECRET")), nil
	})
	if err != nil {
		return nil, err
	}

	claims := parsed.Claims.(jwt.MapClaims)

	return &dto.ClaimsJWT{
		Sub:  int(claims["sub"].(float64)),
		Role: claims["role"].(string),
	}, nil
}
