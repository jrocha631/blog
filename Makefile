SHELL := /bin/bash
ROOT_DIR := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))

.PHONY: db-up db-down backend frontend dev test-backend build-frontend

db-up:
	cd "$(ROOT_DIR)infra" && docker compose up -d

db-down:
	cd "$(ROOT_DIR)infra" && docker compose down

backend:
	cd "$(ROOT_DIR)backend" && mvn spring-boot:run

frontend:
	cd "$(ROOT_DIR)frontend" && npm install && npm run dev

dev:
	@set -euo pipefail; \
	cd "$(ROOT_DIR)infra" && docker compose up -d; \
	( cd "$(ROOT_DIR)backend" && mvn spring-boot:run ) & BACK_PID=$$!; \
	( cd "$(ROOT_DIR)frontend" && npm install && npm run dev ) & FRONT_PID=$$!; \
	trap 'kill $$BACK_PID $$FRONT_PID 2>/dev/null || true' INT TERM EXIT; \
	wait

test-backend:
	cd "$(ROOT_DIR)backend" && mvn test

build-frontend:
	cd "$(ROOT_DIR)frontend" && npm install && npm run build


