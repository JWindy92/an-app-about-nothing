package main

import (
	"log"
	"net/http"

	"github.com/JWindy92/an-app-about-nothing/internal/api"
	"github.com/JWindy92/an-app-about-nothing/internal/auth"
	"github.com/JWindy92/an-app-about-nothing/internal/datastore"
	"github.com/JWindy92/an-app-about-nothing/internal/users"
	"github.com/gin-gonic/gin"
)

func main() {
	log.Println("Running an app about nothing")
	/* --------------------------------- init DB -------------------------------- */
	db := &datastore.PostgresDB{}

	cfg := datastore.Config{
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

	/* -------------------------------- init API -------------------------------- */
	api := api.Api{
		DB: *db,
		UserService: users.UserService{
			Authenticator: &auth.DefaultAuthenticator{},
		},
	}
	r := gin.Default()

	// CORS middleware
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	})

	// Home Route
	r.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "Welcome to An App About Nothing",
		})
	})

	// Login Route
	r.POST("/login", api.LoginHandler)

	// Signup Route
	r.POST("/signup", api.SaveUserHandler)

	// Start server
	if err := r.Run(":8080"); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
