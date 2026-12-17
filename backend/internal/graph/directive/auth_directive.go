package directive

import (
	"context"
	"errors"
	"slices"

	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/utils"

	"github.com/99designs/gqlgen/graphql"
)

func AuthDirective(ctx context.Context, obj any, next graphql.Resolver, role []model.AuthRole) (res any, err error) {
	user, err := utils.Graph.GetUserCtx(ctx)
	if err != nil {
		return nil, err
	}

	if slices.Contains(role, model.AuthRoleAll) {
		return next(ctx)
	}

	roleUser := user.Role

	if !slices.Contains(role, model.AuthRole(roleUser)) {
		return nil, errors.New("Unauthorized")
	}

	return next(ctx)
}
