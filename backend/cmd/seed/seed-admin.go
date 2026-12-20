package main

import (
	"context"
	"errors"
	"fmt"

	"buymeaticket-backend/internal/database"
	"buymeaticket-backend/internal/entity"
	"buymeaticket-backend/internal/graph/model"
	"buymeaticket-backend/internal/repository"
	"buymeaticket-backend/internal/utils"

	"github.com/joho/godotenv"
	"gorm.io/gorm"
)

func main() {
	err := godotenv.Load()
	if err != nil {
		panic("cant load .env file")
	}

	db, err := database.NewGorm()
	if err != nil {
		panic("cant connect to database")
	}

	userRepository := repository.NewUserRepository(db)

	password, err := utils.EncryptPassword("insan1601")
	if err != nil {
		panic(err.Error())
	}

	userAdmin := &entity.User{
		Name:     "Super Admin",
		Email:    "admin@gmail.com",
		Password: password,
		Role:     model.AuthRoleSuperAdmin.String(),
	}

	err = userRepository.Create(context.Background(), userAdmin)
	if err != nil && !errors.Is(err, gorm.ErrDuplicatedKey) {
		panic(err.Error())
	}
	fmt.Println("Success seed admin account")
}
