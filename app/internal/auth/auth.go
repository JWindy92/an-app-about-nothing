package auth

type DummyAuthenticator struct {
	DummyPasswordHasher
}

func (a *DummyAuthenticator) CheckPassword(pw string, hash string) bool {
	return a.CompareHash(pw, hash)
}

type DefaultAuthenticator struct {
	BcryptPasswordHasher
}

func (a *DefaultAuthenticator) CheckPassword(pw string, hash string) bool {
	return a.CompareHash(pw, hash)
}
