package users

import (
	"time"

	"github.com/JWindy92/an-app-about-nothing/internal/datastore"
	"gorm.io/gorm"
)

type PasswordHasher interface {
	ToHash(string) (string, error)
	CompareHash(string, string) bool
}

type User struct {
	gorm.Model
	ID           int       `json:"id"`
	Email        string    `gorm:"uniqueIndex;not null" json:"email"`
	Password     string    `gorm:"-" json:"password,omitempty"`
	PasswordHash string    `json:"password_hash,omitempty"`
	CreatedAt    time.Time `json:"created_at"`
	UpdatedAt    time.Time `json:"updated_at"`
}

// TODO Password hashing/dehashing
// TODO: DB - Get,Save,Update,Delete

/* ------------------------------ DB operations ----------------------------- */

// Save creates or updates the user
func (u *User) Save(db *datastore.PostgresDB) error {
	var existing User
	err := db.DB.Where("email = ?", u.Email).First(&existing).Error

	if err == nil {
		// User exists, update it
		u.ID = int(existing.ID)
		return db.DB.Model(&existing).Updates(map[string]interface{}{
			"password_hash": u.PasswordHash,
			"updated_at":    time.Now(),
		}).Error
	}

	if err == gorm.ErrRecordNotFound {
		// User doesn't exist, create it
		return db.DB.Create(u).Error
	}

	return err
}
