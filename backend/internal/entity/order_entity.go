package entity

import (
	"database/sql"
	"time"
)

type OrderStatus string

const (
	PENDING OrderStatus = "PENDING"
	FAILED  OrderStatus = "FAILED"
	SUCCESS OrderStatus = "SUCCESS"
)

type Order struct {
	ID        int          `gorm:"primaryKey"`
	UserID    int          `gorm:"column:user_id"`
	TicketID  int          `gorm:"column:ticket_id"`
	Status    OrderStatus  `gorm:"column:status"`
	CreatedAt time.Time    `gorm:"column:created_at"`
	UpdatedAt sql.NullTime `gorm:"column:updated_at"`

	User   *User   `gorm:"foreignKey:user_id;references:id"`
	Ticket *Ticket `gorm:"foreignKey:ticket_id;references:id"`
}

func (Order) TableName() string {
	return "orders"
}

type OrderBuyer struct {
	ID          int          `gorm:"primaryKey"`
	Name        string       `gorm:"column:name"`
	Email       string       `gorm:"column:email"`
	PhoneNumber string       `gorm:"column:phone_number"`
	UserID      int          `gorm:"column:user_id"`
	OrderID     int          `gorm:"column:order_id"`
	CreatedAt   time.Time    `gorm:"column:created_at"`
	UpdatedAt   sql.NullTime `gorm:"column:updated_at"`

	User  *User  `gorm:"foreignKey:user_id;references:id"`
	Order *Order `gorm:"foreignKey:order_id;references:id"`
}

func (OrderBuyer) TableName() string {
	return "order_buyers"
}

type OrderDetail struct {
	ID              int          `gorm:"primaryKey"`
	TicketVariantID int          `gorm:"column:ticket_variant_id"`
	OrderID         int          `gorm:"column:Order_id"`
	Quantity        int          `gorm:"column:quantity"`
	Price           int          `gorm:"column:price"`
	Total           int          `gorm:"column:total"`
	CreatedAt       time.Time    `gorm:"column:created_at"`
	UpdatedAt       sql.NullTime `gorm:"column:updated_at"`

	TicketVariant *TicketVariant `gorm:"foreignKey:ticket_variant_id;references:id"`
	Order         *Order         `gorm:"foreignKey:order_id;references:id"`
}

func (OrderDetail) TableName() string {
	return "order_details"
}
