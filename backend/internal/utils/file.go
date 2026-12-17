package utils

import (
	"fmt"
	"io"
	"mime/multipart"
	"os"
	"path/filepath"
	"time"
)

const PathTicketBanner = "/uploads/banner-ticket"

func SaveBannerTicketImage(fileHeader *multipart.FileHeader) (string, error) {
	filename := fmt.Sprintf("%v.%v", time.Now().Unix(), filepath.Ext(fileHeader.Filename))

	fullpathFilename := filepath.Join(PathTicketBanner, filename)

	file, err := fileHeader.Open()
	if err != nil {
		return fullpathFilename, err
	}

	defer file.Close()

	dst, err := os.Create(fullpathFilename)
	if err != nil {
		return fullpathFilename, err
	}

	_, err = io.Copy(dst, file)
	return fullpathFilename, err
}
