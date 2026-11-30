package dto

import "time"

const HeaderJWTKey = "x-acc-token"

type ClaimsJWT struct {
	Sub  int
	Role string
	Exp  time.Time
}
