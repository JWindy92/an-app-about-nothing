package users

import (
	"fmt"
	"testing"

	"github.com/JWindy92/an-app-about-nothing/internal/auth"
	"github.com/JWindy92/an-app-about-nothing/internal/datastore"
)

var u = User{
	Email:        "example@test.com",
	Password:     "12345",
	PasswordHash: "hashed_password_here",
}

var db_cfg = datastore.Config{
	Host:     "localhost",
	Port:     5432,
	User:     "appuser",
	Password: "apppassword",
	Database: "an_app_db",
	SSLMode:  "disable",
}

func TestSave(t *testing.T) {
	svc := UserService{
		Authenticator: &auth.DummyAuthenticator{},
	}
	db := datastore.PostgresDB{}
	err := db.Connect(db_cfg)
	if err != nil {
		t.Fatalf("failed to connect: %v", err)
	}
	defer db.Close()

	// Auto-migrate the schema
	db.DB.AutoMigrate(&User{})

	// err = u.Save(&db)
	err = svc.SaveUser(&db, &u)
	if err != nil {
		t.Errorf("something went wrong: %v", err)
	}

	// Verify it was saved
	if u.ID == 0 {
		t.Error("user ID should be set after save")
	}
}

func TestGetByEmail(t *testing.T) {
	s := UserService{}
	db := datastore.PostgresDB{}
	err := db.Connect(db_cfg)
	if err != nil {
		t.Fatalf("failed to connect: %v", err)
	}
	defer db.Close()

	user, err := s.FindByEmail(&db, u.Email)
	if err != nil {
		t.Fatalf("failed to get user: %v", err)
	}
	fmt.Println(user)
}
