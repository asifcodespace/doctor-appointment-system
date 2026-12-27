package db

import (
	"fmt"
	"os"
	"strings"

	"github.com/jmoiron/sqlx"
)

// SeedDefaultData inserts starter records into empty tables for local development.
// Set SEED_DEFAULT_DATA=false to skip seeding in production environments.
func SeedDefaultData(db *sqlx.DB) error {
	if strings.EqualFold(strings.TrimSpace(os.Getenv("SEED_DEFAULT_DATA")), "false") {
		return nil
	}

	query := `
		INSERT INTO doctors (name, specialty, daily_capacity, is_on_duty, bar_color)
		SELECT 'Dr Nafis Tarafder', 'General Practitioner', 10, TRUE, '#2DD4BF'
		WHERE NOT EXISTS (SELECT 1 FROM doctors)
	`

	if _, err := db.Exec(query); err != nil {
		return err
	}

	fmt.Println("Default seed data checked")
	return nil
}
