package utils

import (
	"crypto/sha512"
	"encoding/hex"
	"fmt"
	"strconv"
	"strings"
	"time"
)

func CreateTicketSlug(title string) string {

	title = strings.TrimSpace(title)

	dashed := strings.ReplaceAll(title, " ", "-")

	if len(dashed) >= 15 {
		dashed = dashed[:14]
	}

	return fmt.Sprintf("%v-%v", dashed, strconv.Itoa(int(time.Now().Unix())))
}

func HashSHA512(v string) string {
	hash := sha512.New()
	hash.Write([]byte(v))
	hashedData := hash.Sum(nil)
	hexHash := hex.EncodeToString(hashedData)
	return hexHash
}
