# SATSET API Documentation

API Routes for SATSET Food Delivery Application built with Next.js App Router.

## Base URL

```
http://localhost:3000/api
```

## Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

### Test Tokens (Mock Data)

| Role      | Token          | User ID |
|-----------|----------------|---------|
| Customer  | token_abc123   | 1       |
| Merchant  | token_def456   | 2       |
| Driver    | token_ghi789   | 3       |

---

## AUTH APIs

### POST `/api/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "phone": "081234567890",
  "role": "customer"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "4",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "customer"
    },
    "token": "token_xxx"
  }
}
```

---

### POST `/api/auth/login`

Authenticate user and get token.

**Request Body:**
```json
{
  "email": "user@satset.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "1",
      "email": "user@satset.com",
      "name": "Test User",
      "role": "customer"
    },
    "token": "token_abc123"
  }
}
```

---

### POST `/api/auth/logout`

Invalidate current token.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### POST `/api/auth/forgot-password`

Send password reset email.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "If email exists, reset link has been sent"
}
```

---

### POST `/api/auth/reset-password`

Reset password with token.

**Request Body:**
```json
{
  "token": "reset_token_here",
  "password": "newpassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password reset successfully",
  "data": {
    "token": "new_token_here"
  }
}
```

---

## MERCHANT APIs

### GET `/api/merchants`

List all merchants with optional filters.

**Query Parameters:**
- `category` - Filter by category (e.g., "indonesian", "japanese", "italian")
- `rating` - Minimum rating (e.g., "4.0")
- `location` - Filter by location (e.g., "Jakarta", "Bandung")

**Example:** `GET /api/merchants?category=japanese&rating=4.0`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "merchants": [
      {
        "id": "1",
        "name": "Warung Nusantara",
        "description": "Authentic Indonesian cuisine",
        "category": "indonesian",
        "rating": 4.5,
        "location": "Jakarta",
        "address": "Jl. Sudirman No. 123",
        "phone": "081234567890",
        "openingHours": { "open": "08:00", "close": "22:00" },
        "isOpen": true
      }
    ],
    "total": 1
  }
}
```

---

### GET `/api/merchants/[id]`

Get merchant details.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "name": "Warung Nusantara",
    "description": "Authentic Indonesian cuisine",
    "category": "indonesian",
    "rating": 4.5,
    "location": "Jakarta",
    "address": "Jl. Sudirman No. 123",
    "isOpen": true
  }
}
```

---

### POST `/api/merchants`

Create a new merchant. **Merchant only.**

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "My Restaurant",
  "description": "Best food in town",
  "category": "indonesian",
  "address": "Jl. Baru No. 1, Jakarta",
  "phone": "081234567899",
  "openingHours": {
    "open": "09:00",
    "close": "21:00"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Merchant created successfully",
  "data": { /* merchant object */ }
}
```

---

### PUT `/api/merchants/[id]`

Update merchant. **Merchant only (owner).**

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "Updated Name",
  "isOpen": false
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Merchant updated successfully",
  "data": { /* updated merchant */ }
}
```

---

## MENU APIs

### GET `/api/merchants/[id]/menu`

List menu items for a merchant.

**Query Parameters:**
- `category` - Filter by category (e.g., "main", "beverage", "dessert")

**Response (200):**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "1",
        "merchantId": "1",
        "name": "Nasi Goreng",
        "description": "Classic Indonesian fried rice",
        "price": 25000,
        "category": "main",
        "image": "https://example.com/nasigoreng.jpg",
        "isAvailable": true
      }
    ],
    "total": 1
  }
}
```

---

### POST `/api/merchants/[id]/menu`

Add menu item. **Merchant only (owner).**

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "Ayam Geprek",
  "description": "Crispy chicken with sambal",
  "price": 28000,
  "category": "main",
  "image": "https://example.com/ayaugeprek.jpg",
  "isAvailable": true
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Menu item added successfully",
  "data": { /* menu item */ }
}
```

---

### PUT `/api/merchants/[id]/menu/[itemId]`

Update menu item. **Merchant only (owner).**

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "name": "Updated Name",
  "price": 30000,
  "isAvailable": false
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Menu item updated successfully",
  "data": { /* updated item */ }
}
```

---

### DELETE `/api/merchants/[id]/menu/[itemId]`

Delete menu item. **Merchant only (owner).**

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "message": "Menu item deleted successfully"
}
```

---

## ORDER APIs

### GET `/api/orders`

List user's orders based on role.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `status` - Filter by status

**Response (200):**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": "1",
        "customerId": "1",
        "merchantId": "1",
        "driverId": null,
        "items": [
          { "menuItemId": "1", "name": "Nasi Goreng", "quantity": 2, "price": 25000 }
        ],
        "totalAmount": 66000,
        "status": "pending",
        "deliveryAddress": "Jl. Merdeka No. 100, Jakarta",
        "notes": "Tidak pedas",
        "createdAt": "2024-01-15T10:00:00Z"
      }
    ],
    "total": 1
  }
}
```

---

### POST `/api/orders`

Create new order. **Customer only.**

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "merchantId": "1",
  "items": [
    { "menuItemId": "1", "quantity": 2, "price": 25000 },
    { "menuItemId": "3", "quantity": 2, "price": 8000 }
  ],
  "deliveryAddress": "Jl. Merdeka No. 100, Jakarta",
  "notes": "Tidak pedas"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": { /* order object */ }
}
```

---

### GET `/api/orders/[id]`

Get order details.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "data": { /* order object */ }
}
```

---

### PUT `/api/orders/[id]`

Update order status.

**Headers:** `Authorization: Bearer <token>`

**Role-based allowed transitions:**
- **Customer:** `cancelled`
- **Merchant:** `confirmed`, `preparing`, `ready`, `cancelled`
- **Driver:** `picked_up`, `delivered`

**Request Body:**
```json
{
  "status": "confirmed"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Order updated successfully",
  "data": { /* updated order */ }
}
```

---

### POST `/api/orders/[id]/cancel`

Cancel an order. **Customer only (owner).**

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "message": "Order cancelled successfully",
  "data": { /* cancelled order */ }
}
```

---

## DRIVER APIs

### GET `/api/drivers`

Get driver profile. **Driver only.**

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "3",
    "name": "Test Driver",
    "status": "online",
    "currentLocation": { "latitude": -6.2088, "longitude": 106.8456 },
    "earnings": {
      "today": 150000,
      "week": 750000,
      "month": 3000000
    }
  }
}
```

---

### GET `/api/drivers/available`

List available orders for pickup. **Driver only.**

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "orders": [
      {
        "id": "1",
        "merchantName": "Warung Nusantara",
        "totalAmount": 66000,
        "status": "ready",
        "deliveryAddress": "Jl. Merdeka No. 100, Jakarta",
        "pickupAddress": "Jl. Sudirman No. 123, Jakarta",
        "distance": 2.5,
        "estimatedEarning": 15000
      }
    ],
    "total": 1
  }
}
```

---

### POST `/api/drivers/accept/[orderId]`

Accept an order. **Driver only.**

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "message": "Order accepted successfully",
  "data": { /* order with driverId assigned */ }
}
```

---

### PUT `/api/drivers/location`

Update driver location. **Driver only.**

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "latitude": -6.2088,
  "longitude": 106.8456
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Location updated successfully",
  "data": {
    "latitude": -6.2088,
    "longitude": 106.8456
  }
}
```

---

### GET `/api/drivers/earnings`

Get driver earnings. **Driver only.**

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `period` - Filter by period: `today`, `week`, `month`, `all`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "summary": {
      "today": 150000,
      "week": 750000,
      "month": 3000000,
      "total": 15000000
    },
    "transactions": [
      {
        "id": "txn_1",
        "orderId": "101",
        "amount": 25000,
        "type": "delivery",
        "createdAt": "2024-01-15T14:00:00Z"
      }
    ],
    "stats": {
      "totalDeliveries": 450,
      "averageRating": 4.8,
      "completionRate": 98.5
    },
    "periodTotal": 150000
  }
}
```

---

## PAYMENT APIs

### POST `/api/payments/create`

Create a payment.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "orderId": "1",
  "method": "ewallet",
  "amount": 66000
}
```

**Methods:** `ewallet`, `bank_transfer`, `credit_card`, `cod`

**Response (201):**
```json
{
  "success": true,
  "message": "Payment created successfully",
  "data": {
    "paymentId": "pay_3",
    "transactionId": "txn_xxx",
    "amount": 66000,
    "method": "ewallet",
    "status": "pending",
    "paymentUrl": "https://payment.satset.com/pay/pay_3"
  }
}
```

---

### GET `/api/payments/[id]`

Get payment status.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "pay_1",
    "orderId": "1",
    "amount": 66000,
    "method": "ewallet",
    "status": "completed",
    "transactionId": "txn_abc123",
    "createdAt": "2024-01-15T10:00:00Z",
    "completedAt": "2024-01-15T10:01:00Z"
  }
}
```

---

### POST `/api/payments/callback`

Payment gateway callback (webhook). No auth required.

**Request Body:**
```json
{
  "paymentId": "pay_1",
  "status": "success",
  "transactionId": "gateway_txn_123",
  "message": "Payment successful"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Payment confirmed",
  "data": { /* updated payment */ }
}
```

---

## CHAT APIs

### GET `/api/chat/[orderId]`

Get chat history for an order.

**Headers:** `Authorization: Bearer <token>`

**Response (200):**
```json
{
  "success": true,
  "data": {
    "messages": [
      {
        "id": "msg_1",
        "orderId": "1",
        "senderId": "1",
        "senderRole": "customer",
        "message": "Hello, apa kabar?",
        "type": "text",
        "read": true,
        "createdAt": "2024-01-15T10:05:00Z"
      }
    ],
    "total": 1,
    "unreadCount": 0
  }
}
```

---

### POST `/api/chat/[orderId]`

Send a message in an order chat.

**Headers:** `Authorization: Bearer <token>`

**Request Body:**
```json
{
  "message": "Pesanan sudah dalam perjalanan",
  "type": "text"
}
```

**Types:** `text`, `image`, `location`

**Response (201):**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "data": {
    "id": "msg_xxx",
    "orderId": "1",
    "senderId": "3",
    "senderRole": "driver",
    "message": "Pesanan sudah dalam perjalanan",
    "type": "text",
    "read": false,
    "createdAt": "2024-01-15T10:20:00Z"
  }
}
```

---

## Status Codes

| Code | Description |
|------|-------------|
| 200  | Success |
| 201  | Created |
| 400  | Bad Request / Validation Error |
| 401  | Unauthorized |
| 403  | Forbidden |
| 404  | Not Found |
| 500  | Internal Server Error |

---

## Response Format

All responses follow this format:

**Success:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* payload */ }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Error description",
  "errors": [ /* zod validation errors if any */ ]
}
```

---

## Order Status Flow

```
pending -> confirmed -> preparing -> ready -> picked_up -> delivered
                |                      |
                +------ cancelled <----+
```

---

## Roles & Permissions

| Role     | Description |
|----------|-------------|
| customer | Can browse, order, cancel orders, chat |
| merchant | Can manage menu, update order status |
| driver   | Can accept orders, update location, deliver |
| admin    | Full access (not implemented in mock) |
