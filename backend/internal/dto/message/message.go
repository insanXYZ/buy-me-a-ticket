package message

const (
	ErrEmailRegistered                        = "Email has been registered"
	ErrEncryptedPassword                      = "Server was broke"
	ErrLogin                                  = "Email or password wrong"
	ErrTicketCategoryCreateNameAlreadyCreated = "Ticket category name already created"
	ErrTicketCategoryInvalid                  = "Invalid Ticket"
	ErrUpdateTicketInvalid                    = "Invalid update ticket"
	ErrOrderTicketLimitQuantity               = "Ticked was exceeds the limit"
	ErrInvalidVerifyingSignKeyMidtrans        = "Invalid signature key"

	SuccessLogin                = "Login successful"
	SuccessMe                   = "Retrieve me successful"
	SuccessRegister             = "Register successful"
	SuccessCreateTicketCategory = "Create ticket category successful"
	SuccessUpdateTicketCategory = "Update ticket category successful"
	SuccessDeleteTicketCategory = "Delete ticket category successful"
	SuccessCreateTicket         = "Create ticket successful"
	SuccessUpdateTicket         = "Update ticket successful"
	SuccessDeleteTicket         = "Delete ticket successful"
	SuccessCreateOrder          = "Create order successful"
	SuccessUploadTicketBanner   = "Success upload ticket banner"
	SuccessLogout               = "Success logout"
	SuccessRetrieveTicket       = "Success retrieve ticket"
	SuccessRetrieveTickets      = "Success retrieve tickets"
	SuccessRetrieveCategories   = "Success retrieve categories"
)
