package auth

import (
	"log"
	"testing"
)

func TestCheckHash(t *testing.T) {
	hasher := BcryptPasswordHasher{}
	pw := "12345"
	hash := "$2a$10$EdcU9oXD0x.qtAJfreOIoOupQgNgy6Byv3/EiKiEuJHIQ1hxMZNSO"
	log.Println(hasher.CompareHash(pw, hash))
}
