package controllers

import (
	"context"
	"net/http"

	"buymeaticket-backend/internal/dto"
	"buymeaticket-backend/internal/dto/message"
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/services"
	"buymeaticket-backend/internal/utils"
)

type AuthController struct {
	authService *services.AuthService
}

func NewAuthController(authService *services.AuthService) *AuthController {
	return &AuthController{
		authService: authService,
	}
}

func (a *AuthController) Login(ctx context.Context, input model.LoginInput) (*model.LoginResponse, error) {
	token, err := a.authService.LoginHandler(ctx, &input)
	if err != nil {
		return &model.LoginResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	cookie := new(http.Cookie)
	cookie.Value = token
	cookie.Name = dto.HeaderJWTKey
	cookie.HttpOnly = true
	cookie.Path = "/"
	cookie.Secure = true

	writer, err := utils.Graph.GetWriterRespCtx(ctx)
	if err != nil {
		return nil, err
	}

	http.SetCookie(writer, cookie)

	return &model.LoginResponse{
		Message: message.SuccessLogin,
		Token:   &token,
		Success: true,
	}, nil
}

func (a *AuthController) Register(ctx context.Context, input model.RegisterInput) (*model.RegisterResponse, error) {
	err := a.authService.RegisterHandler(ctx, &input)
	if err != nil {
		return &model.RegisterResponse{
			Success: false,
			Message: err.Error(),
		}, nil
	}

	return &model.RegisterResponse{
		Success: true,
		Message: "Success register",
	}, nil
}

func (a *AuthController) Refresh(ctx context.Context) (*model.RefreshTokenResponse, error) {
	return nil, nil
}

func (a *AuthController) Logout(ctx context.Context) (*model.LogoutResponse, error) {
	writer, err := utils.Graph.GetWriterRespCtx(ctx)
	if err != nil {
		return nil, err
	}

	cookie := new(http.Cookie)
	cookie.Name = dto.HeaderJWTKey
	cookie.HttpOnly = true
	cookie.Path = "/"
	cookie.Secure = true
	cookie.MaxAge = -1

	http.SetCookie(writer, cookie)

	return &model.LogoutResponse{
		Success: true,
		Message: message.SuccessLogout,
	}, nil
}
