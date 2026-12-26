package entity

import (
	"database/sql"
	"time"

	"github.com/lib/pq"
	"gorm.io/gorm"
)

type TicketCategory struct {
	ID        int          `gorm:"primaryKey;column:id"`
	Name      string       `gorm:"column:name"`
	CreatedAt time.Time    `gorm:"column:created_at"`
	UpdatedAt sql.NullTime `gorm:"column:updated_at"`
}

type TicketCategoryWithNumberOfTickets struct {
	TicketCategory
	NumberOfTickets int `gorm:"column:number_of_tickets"`
}

func (TicketCategory) TableName() string {
	return "ticket_categories"
}

type TicketStatus = string

const (
	PendingTicket  TicketStatus = "PENDING"
	AcceptTicket   TicketStatus = "ACCEPT"
	RejectTicket   TicketStatus = "REJECT"
	TakeDownTicket TicketStatus = "TAKEDOWN"
)

type Ticket struct {
	ID               int            `gorm:"primaryKey;column:id"`
	UserID           int            `gorm:"column:user_id"`
	TicketCategoryID int            `gorm:"column:ticket_category_id"`
	Status           TicketStatus   `gorm:"column:status"`
	CreatedAt        time.Time      `gorm:"column:created_at"`
	UpdatedAt        sql.NullTime   `gorm:"column:updated_at"`
	DeletedAt        gorm.DeletedAt `gorm:"index"`

	TicketDetail   *TicketDetail   `gorm:"foreignKey:ticket_id;references:id"`
	TicketCategory *TicketCategory `gorm:"foreignKey:ticket_category_id;references:id"`
	TicketVariants []TicketVariant `gorm:"foreignKey:ticket_id;references:id"`
	User           *User           `gorm:"foreignKey:user_id;references:id"`
}

func (Ticket) TableName() string {
	return "tickets"
}

type TicketDetail struct {
	ID               int            `gorm:"primaryKey;column:id"`
	TicketID         int            `gorm:"column:ticket_id"`
	Title            string         `gorm:"column:title"`
	Slug             string         `gorm:"column:slug"`
	Description      string         `gorm:"column:description"`
	Location         string         `gorm:"column:location"`
	LineUps          pq.StringArray `gorm:"column:line_ups;type:varchar(30)[];not null;default:'{}'"`
	EventDate        string         `gorm:"column:event_date"`
	EventStartTime   string         `gorm:"column:event_start_time"`
	EventEndTime     string         `gorm:"column:event_end_time"`
	TermAndCondition string         `gorm:"column:term_and_condition"`
	Image            string         `gorm:"column:image"`
	CreatedAt        time.Time      `gorm:"column:created_at"`
	UpdatedAt        sql.NullTime   `gorm:"column:updated_at"`

	Ticket *Ticket `gorm:"foreignKey:ticket_id;references:id"`
}

func (TicketDetail) TableName() string {
	return "ticket_details"
}

type TicketVariant struct {
	ID        int            `gorm:"primaryKey;column:id"`
	TicketID  int            `gorm:"column:ticket_id"`
	Name      string         `gorm:"column:name"`
	Price     int            `gorm:"column:price"`
	Perks     pq.StringArray `gorm:"column:perks;type:varchar(10)[]"`
	Quota     int            `gorm:"column:quota"`
	Active    bool           `gorm:"column:active"`
	CreatedAt time.Time      `gorm:"column:created_at"`
	UpdatedAt sql.NullTime   `gorm:"column:updated_at"`
	Ticket    Ticket         `gorm:"foreignKey:ticket_id;references:id"`
}

func (TicketVariant) TableName() string {
	return "ticket_variants"
}

type TicketApprovalStatus = string

const (
	PendingApproval = "PENDING"
	ApproveApproval = "APPROVE"
	RejectApproval  = "REJECT"
)

type TicketApproval struct {
	ID        int                  `gorm:"column:id;primaryKey"`
	TicketID  int                  `gorm:"column:ticket_id"`
	Status    TicketApprovalStatus `gorm:"column:status"`
	CreatedAt time.Time            `gorm:"column:created_at"`
	UpdatedAt sql.NullTime         `gorm:"column:updated_at"`
	Ticket    *Ticket              `gorm:"foreignKey:ticket_id;references:id"`
}

func (TicketApproval) TableName() string {
	return "ticket_approvals"
}

type TicketApprovalHistory struct {
	ID               int                  `gorm:"column:id;primaryKey"`
	TicketID         int                  `gorm:"column:ticket_id"`
	TicketApprovalID int                  `gprm:"column:ticket_approval_id"`
	FromStatus       TicketApprovalStatus `gorm:"column:from_status"`
	ToStatus         TicketApprovalStatus `gorm:"column:to_status"`
	Reason           string               `gorm:"column:reason"`
	ReviewedBy       int                  `gorm:"column:reviewed_by"`
	CreatedAt        time.Time            `gorm:"column:created_at"`
	Ticket           *Ticket              `gorm:"foreignKey:ticket_id;references:id"`
	TicketApproval   *TicketApproval      `gorm:"foreignKey:ticket_approval_id;references:id"`
	User             *User                `gorm:"foreignKey:reviewed_by;references:id"`
}

func (TicketApprovalHistory) TableName() string {
	return "ticket_approval_histories"
}
