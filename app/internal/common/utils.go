package common

type DummyPasswordHasher struct{}

func (h *DummyPasswordHasher) ToHash(pw string) string {
	return pw
}

func (h *DummyPasswordHasher) FromHash(hash string) string {
	return hash
}
