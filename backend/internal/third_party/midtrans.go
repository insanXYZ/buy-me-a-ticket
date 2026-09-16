package thirdparty

import (
	"os"

	"github.com/midtrans/midtrans-go"
	"github.com/midtrans/midtrans-go/snap"
)

func NewMidtrans() snap.Client {
	serverKey := os.Getenv("MIDTRANS_SERVER_KEY")

	s := snap.Client{}
	s.New(serverKey, midtrans.Sandbox)

	return s
}
