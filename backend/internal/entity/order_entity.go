package entity

import (
	"database/sql"
	"time"
)

type OrderStatus string

const (
	PendingOrder OrderStatus = "PENDING"
	FailedOrder  OrderStatus = "FAILED"
	SuccessOrder OrderStatus = "SUCCESS"
	RefundOrder  OrderStatus = "REFUND"
)

type Order struct {
	ID        string       `gorm:"primaryKey"`
	UserID    int          `gorm:"column:user_id"`
	TicketID  int          `gorm:"column:ticket_id"`
	Status    OrderStatus  `gorm:"column:status"`
	CreatedAt time.Time    `gorm:"column:created_at"`
	UpdatedAt sql.NullTime `gorm:"column:updated_at"`

	User        *User        `gorm:"foreignKey:user_id;references:id"`
	Ticket      *Ticket      `gorm:"foreignKey:ticket_id;references:id"`
	OrderDetail *OrderDetail `gorm:"foreignKey:order_id;references:id"`
}

func (Order) TableName() string {
	return "orders"
}

type OrderDetail struct {
	ID              int          `gorm:"primaryKey"`
	TicketVariantID int          `gorm:"column:ticket_variant_id"`
	OrderID         string       `gorm:"column:Order_id"`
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

type OrderRefundStatus = string

const (
	PendingOrderRefund = "PENDING"
	AcceptOrderRefund  = "ACCEPT"
	RejectOrderRefund  = "REJECT"
)

type OrderRefund struct {
	ID         int               `gorm:"column:id;primaryKey"`
	OrderID    string            `gorm:"column:order_id"`
	Status     OrderRefundStatus `gorm:"column:status"`
	ReviewedBy int               `gorm:"column:reviewed_by"`
	CreatedAt  time.Time         `gorm:"column:created_at"`
	UpdatedAt  sql.NullTime      `gorm:"column:updated_at"`

	Order *Order `gorm:"foreignKey:order_id;references:id"`
	User  *User  `gorm:"foreignKey:reviewed_by;references:id"`
}

func (OrderRefund) TableName() string {
	return "order_refunds"
}
