## FoodExpress Backend (Node + Express + PostgreSQL + Prisma)

### Features
- **Auth**: JWT + bcrypt password hashing
- **DB**: PostgreSQL via Prisma ORM
- **Restaurants & menu** APIs
- **Orders**: create order from cart items, store order + order items
- **Payments**: Razorpay order create + signature verification (mock flow for frontend integration)
- **Order status flow**: PLACED → PREPARING → OUT_FOR_DELIVERY → DELIVERED (10/20/30 seconds)
- **Realtime tracking**: Socket.io room per `orderId`, emits `orderStatusUpdate`
- **Security/ops**: Helmet, rate-limiting, CORS, Morgan logging, standard API response format

---

## Quickstart

### 1) Install dependencies
From `backend/`:

```bash
npm install
```

### 2) Configure environment
Copy `.env.example` to `.env` and set values:

```bash
PORT=5000
DATABASE_URL="postgresql://postgres:password@localhost:5432/foodexpress?schema=public"
JWT_SECRET="change-me"
JWT_EXPIRES_IN="7d"
CORS_ORIGIN="http://localhost:4001"
RAZORPAY_KEY_ID="rzp_test_xxxxx"
RAZORPAY_KEY_SECRET="xxxxx"
```

### 3) Create tables

```bash
npm run db:migrate
```

### 4) Run server

```bash
npm run dev
```

Health check: `GET /health`

---

## API (required routes)

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Restaurants / Menu
- `GET /api/restaurants`
- `GET /api/restaurants/:id/menu`

### Orders
- `POST /api/orders/create` (JWT required)
- `GET /api/orders/:id` (JWT required)
- `GET /api/orders/user/:userId` (JWT required)

### Payments (Razorpay verify)
- `POST /api/payments/verify` (JWT required)

All responses use:

```json
{ "success": true, "message": "…", "data": {} }
```

Errors:

```json
{ "success": false, "message": "…", "details": {} }
```

---

## Socket.io (Realtime order tracking)

Client subscribes:

- emit `subscribeOrder` with `{ "orderId": "<id>" }`

Server emits:

- `orderStatusUpdate` with `{ orderId, status, updatedAt }`

Rooms are named: `order:<orderId>`

---

## Notes
- The status scheduler is **in-memory** (simple demo). For production, replace with a job queue (BullMQ, RabbitMQ, etc.) so status updates survive restarts.

