package utils

import (
	"context"
	"errors"
	"net/http"

	"buymeaticket-backend/configs"
	"buymeaticket-backend/internal/dto"
)

var Graph graphUtil

type graphUtil struct{}

func (graphUtil) GetUserCtx(ctx context.Context) (*dto.ClaimsJWT, error) {
	v, ok := ctx.Value(configs.CtxUserKey).(*dto.ClaimsJWT)
	if !ok {
		return nil, errors.New("Unauthorized")
	}

	return v, nil
}

func (graphUtil) GetWriterRespCtx(ctx context.Context) (http.ResponseWriter, error) {
	v, ok := ctx.Value(configs.CtxWriterKey).(http.ResponseWriter)
	if !ok {
		return nil, errors.New("Server was error")
	}
	return v, nil
}
