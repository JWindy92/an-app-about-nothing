package api

import (
	"fmt"
	"net/http"

	"github.com/JWindy92/an-app-about-nothing/internal/datastore"
	"github.com/JWindy92/an-app-about-nothing/internal/users"
	"github.com/gin-gonic/gin"
)

type Api struct {
	DB          datastore.PostgresDB
	UserService users.UserService
}

type LoginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

func (api *Api) SaveUserHandler(c *gin.Context) {
	var user users.User
	// ShouldBindJSON - returns error, doesn't abort automatically
	if err := c.ShouldBindJSON(&user); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	err := api.UserService.SaveUser(&api.DB, &user)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err,
		})
	}
	c.JSON(http.StatusOK, gin.H{
		"message": fmt.Sprintf("user created with id %d", user.ID),
	})
}

func (api *Api) LoginHandler(c *gin.Context) {
	var req LoginRequest
	// ShouldBindJSON - returns error, doesn't abort automatically
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	user, err := api.UserService.FindByEmail(&api.DB, req.Email)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
	}
	is_auth, err := api.UserService.Authenticator.CheckPassword(req.Password, user.PasswordHash)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
	}
	if !is_auth {
		c.JSON(http.StatusForbidden, gin.H{"error": "invalid username or password"})
	}
	c.JSON(http.StatusOK, gin.H{
		"user": user,
	})
}
