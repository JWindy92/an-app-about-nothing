package users

import "github.com/JWindy92/an-app-about-nothing/internal/datastore"

type UserAuthenticator interface {
	PasswordHasher
	CheckPassword(string, string) bool
}
type UserService struct {
	Authenticator UserAuthenticator
}

func (s *UserService) SaveUser(db *datastore.PostgresDB, user *User) error {
	if user.Password != "" {
		hash, err := s.Authenticator.ToHash(user.Password)
		if err != nil {
			return nil
		}
		user.PasswordHash = hash
	}
	return user.Save(db)
}

// FindByEmail retrieves a user by email
func (s *UserService) FindByEmail(db *datastore.PostgresDB, email string) (*User, error) {
	var user User
	err := db.DB.Where("email = ?", email).First(&user).Error
	return &user, err
}

// FindByEmail retrieves a user by email
func (s *UserService) FindById(db *datastore.PostgresDB, id int) (*User, error) {
	var user User
	err := db.DB.Where("email = ?", id).First(&user).Error
	return &user, err
}
