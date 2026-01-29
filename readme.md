# Keploy Gin + Redis API Testing

This project demonstrates how to use **Keploy** to automatically generate and run API tests for a **Go Gin** application using **Redis**, without writing any test code.

---

## Tech Stack
- Go (Gin)
- Redis (Docker)
- Keploy

---

## Prerequisites
- Go 1.20+
- Docker
- Linux / WSL

---

## Setup

```bash
git clone https://github.com/keploy/samples-go.git
cd samples-go/gin-redis
go mod download
go build -o gin-redis
Start Redis
docker compose up redis
Record Tests
sudo keploy record -c "./gin-redis"
App runs at: http://localhost:3000

Test the API
curl "localhost:3000/api/getVerificationCode?email=test@example.com&username=johndoe"
curl --location "localhost:3000/api/verifyCode" \
--header "Content-Type: application/json" \
--data '{"otp":5928,"email":"test@example.com"}'
Run Tests (Without Redis)
sudo keploy test -c "./gin-redis"
Recorded tests are stored in:

keploy/tests/