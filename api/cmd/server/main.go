package main

import (
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"strings"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"

	"uahpikes/api/internal/handlers"
)

func main() {
	r := chi.NewRouter()

	r.Use(middleware.RequestID)
	r.Use(middleware.RealIP)
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)

	allowedOrigins := strings.Split(
		getEnv("ALLOWED_ORIGINS", "http://localhost:3000,http://localhost:3001,http://localhost:3002"),
		",",
	)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   allowedOrigins,
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Accept", "Authorization", "Content-Type"},
		AllowCredentials: true,
		MaxAge:           300,
	}))

	r.Get("/health", handlers.Health)

	// v1 API routes
	r.Route("/v1", func(r chi.Router) {
		r.Route("/auth", func(r chi.Router) {
			// POST /v1/auth/login
			// POST /v1/auth/logout
			// POST /v1/auth/refresh
		})
		r.Route("/users", func(r chi.Router) {
			// GET  /v1/users
			// GET  /v1/users/{id}
			// PUT  /v1/users/{id}
		})
		r.Route("/events", func(r chi.Router) {
			// GET  /v1/events
			// POST /v1/events
			// GET  /v1/events/{id}
			// PUT  /v1/events/{id}
			// DELETE /v1/events/{id}
		})
	})

	port := getEnv("PORT", "8080")
	addr := fmt.Sprintf(":%s", port)
	slog.Info("API server starting", "addr", addr)
	if err := http.ListenAndServe(addr, r); err != nil {
		slog.Error("server failed", "error", err)
		os.Exit(1)
	}
}

func getEnv(key, fallback string) string {
	if v, ok := os.LookupEnv(key); ok {
		return v
	}
	return fallback
}
