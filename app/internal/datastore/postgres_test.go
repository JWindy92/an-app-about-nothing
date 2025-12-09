package datastore

import (
	"context"
	"log"
	"testing"
)

func TestPostgres(t *testing.T) {
	db := &PostgresDB{}

	cfg := Config{
		Host:     "localhost",
		Port:     5432,
		User:     "appuser",
		Password: "apppassword",
		Database: "an_app_db",
		SSLMode:  "disable",
	}

	// Connect
	if err := db.Connect(cfg); err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	// Ping
	ctx := context.Background()
	if err := db.Ping(ctx); err != nil {
		log.Fatal(err)
	}

	// Health check
	if err := db.HealthCheck(ctx); err != nil {
		log.Fatal(err)
	}
}
