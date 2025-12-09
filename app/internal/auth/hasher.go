package auth

import "golang.org/x/crypto/bcrypt"

type DummyPasswordHasher struct{}

func (h *DummyPasswordHasher) ToHash(pw string) (string, error) {
	return pw, nil
}

func (h *DummyPasswordHasher) CompareHash(hash, password string) bool {
	return true
}

type BcryptPasswordHasher struct{}

// ToHash converts a plain password to a bcrypt hash
func (h *BcryptPasswordHasher) ToHash(password string) (string, error) {
	hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		return "", err
	}
	return string(hash), nil
}

// CompareHash verifies if a password matches the hash
// Returns true if password matches, false otherwise
func (h *BcryptPasswordHasher) CompareHash(password, hash string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
	return err == nil
}
