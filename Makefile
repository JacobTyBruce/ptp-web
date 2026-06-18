.PHONY: install dev-api dev-www dev-actives dev-alumni build lint type-check api-tidy

install:
	cd frontend && npm install
	cd api && go mod download

dev-api:
	cd api && go run ./cmd/server

dev-www:
	cd frontend && npm run dev --workspace=packages/www

dev-actives:
	cd frontend && npm run dev --workspace=packages/actives

dev-alumni:
	cd frontend && npm run dev --workspace=packages/alumni

build:
	cd frontend && npm run build
	cd api && go build -o bin/server ./cmd/server

lint:
	cd frontend && npm run lint --workspaces --if-present

type-check:
	cd frontend && npm run type-check --workspaces --if-present

api-tidy:
	cd api && go mod tidy
