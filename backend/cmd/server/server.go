package main

import (
	"fmt"
	"os"

	"buymeaticket-backend/internal/app"
	"buymeaticket-backend/internal/controllers"
	"buymeaticket-backend/internal/database"
	"buymeaticket-backend/internal/repository"
	"buymeaticket-backend/internal/services"
	thirdparty "buymeaticket-backend/internal/third_party"

	"github.com/go-playground/validator/v10"
	"github.com/joho/godotenv"
	"github.com/labstack/echo/v5"
	"github.com/labstack/echo/v5/middleware"
)

const defaultPort = ":8000"

func main() {
	err := godotenv.Load()
	if err != nil {
		panic("cant load .env file")
	}

	db, err := database.NewGorm()
	if err != nil {
		panic("cant connect to database")
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = defaultPort
	}

	v := validator.New()
	e := echo.New()
	e.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowCredentials: true,
	}))

	midtrans := thirdparty.NewMidtrans()

	userRepository := repository.NewUserRepository(db)
	ticketRepository := repository.NewTicketRepository(db)
	ticketCategoryRepository := repository.NewTicketCategoryRepository(db)
	ticketVariantRepository := repository.NewTicketVariantRepository(db)
	ticketDetailRepository := repository.NewTicketDetailRepository(db)
	ticketApprovalRepository := repository.NewTicketApprovalRepository(db)
	ticketApprovalHistoryRepository := repository.NewTicketApprovalHistoryRepository(db)
	orderRepository := repository.NewOrderRepository(db)
	orderDetailRepository := repository.NewOrderDetailRepository(db)

	userService := services.NewUserService(v, userRepository)
	authService := services.NewAuthService(v, userRepository)
	ticketService := services.NewTicketService(v, ticketRepository, ticketCategoryRepository, ticketVariantRepository, ticketDetailRepository, ticketApprovalRepository, ticketApprovalHistoryRepository)
	orderService := services.NewOrderService(v, midtrans, orderRepository, orderDetailRepository, ticketVariantRepository, ticketRepository, userRepository)

	userController := controllers.NewUserController(userService)
	authController := controllers.NewAuthController(authService)
	ticketController := controllers.NewTicketController(ticketService)
	orderController := controllers.NewOrderController(orderService)

	wrapController := controllers.WrapController{
		AuthController:   authController,
		TicketController: ticketController,
		OrderController:  orderController,
		UserController:   userController,
	}

	app.NewGraphHandler(e, v, db, &wrapController)
	app.NewRestHandler(e, &wrapController)

	fmt.Printf("running server on port %v", port)
	if err := e.Start(port); err != nil {
		e.Logger.Error("failed to start server", "error", err)
	}
}
