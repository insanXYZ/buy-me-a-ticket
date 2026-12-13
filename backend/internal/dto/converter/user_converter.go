package converter

import (
	"buymeaticket-backend/internal/entity"
	"buymeaticket-backend/internal/graph/model"
)

func UserEntityToModelGraph(u *entity.User) *model.User {
	if u == nil {
		return nil
	}

	return &model.User{
		ID:    u.ID,
		Name:  u.Name,
		Email: u.Email,
		Role:  u.Role,
	}
}
