package users

type User struct {
	Email        string `json:"email"`
	Password     string `json:"password,omitempty"`
	PasswordHash string `json:"password_hash,omitempty"`
}

// TODO Password hashing/dehashing
// TODO: DB - Get,Save,Update,Delete
