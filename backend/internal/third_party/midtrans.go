package thirdparty

import (
	"buymeaticket-backend/internal/utils"
	"os"

	"github.com/midtrans/midtrans-go"
	"github.com/midtrans/midtrans-go/snap"
)

type Midtrans struct {
	serverKey string
	snap.Client
}

func NewMidtrans() *Midtrans {

	serverKey := os.Getenv("MIDTRANS_SERVER_KEY")

	s := snap.Client{}
	s.New(serverKey, midtrans.Sandbox)

	return &Midtrans{
		serverKey: serverKey,
		Client:    s,
	}
}

func (m *Midtrans) IsVerifyingSignKey(orderID, statusCode, grossAmount, signatureKey string) bool {
	newHash := utils.HashSHA512(orderID + statusCode + grossAmount + m.serverKey)

	return signatureKey == newHash
}
