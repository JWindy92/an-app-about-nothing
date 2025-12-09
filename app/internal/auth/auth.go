package auth

type DummyAuthenticator struct {
	DummyPasswordHasher
}

func (a *DummyAuthenticator) CheckPassword(pw string, hash string) (bool, error) {
	if a.FromHash(hash) == pw {
		return true, nil
	}
	return false, nil
}
