# downbot Backend

Node.js 20+ (ESM JavaScript) authentication backend for **downbot**, structured around strict `routes -> controller -> DAO -> model` layering with JWT access tokens and rotating `httpOnly` refresh cookies.

## Setup & Run

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secrets
npm run dev
```

For production:

```bash
npm start
```

## Vite Dev Proxy Configuration

Because the frontend runs via Vite's dev proxy, CORS is intentionally omitted from the backend. Configure `frontend/vite.config.js` to proxy `/api` requests to the Express server:

```js
export default defineConfig({
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
```

## Authentication Endpoints (`/api/v1/auth`)

### 1. Register (`POST /api/v1/auth/register`)

Request:
```json
{
  "name": "Elena Rostova",
  "email": "elena@fieldnotes.org",
  "password": "Password123"
}
```

Response (`201 Created`):
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "660f1c2e9f1b2c0012345678",
      "name": "Elena Rostova",
      "email": "elena@fieldnotes.org",
      "createdAt": "2027-01-01T00:00:00.000Z",
      "updatedAt": "2027-01-01T00:00:00.000Z"
    },
    "accessToken": "<jwt-access-token>"
  }
}
```

### 2. Login (`POST /api/v1/auth/login`)

Request:
```json
{
  "email": "elena@fieldnotes.org",
  "password": "Password123"
}
```

Response (`200 OK`):
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "660f1c2e9f1b2c0012345678",
      "name": "Elena Rostova",
      "email": "elena@fieldnotes.org",
      "createdAt": "2027-01-01T00:00:00.000Z",
      "updatedAt": "2027-01-01T00:00:00.000Z"
    },
    "accessToken": "<jwt-access-token>"
  }
}
```

Error (`401 Unauthorized`):
```json
{
  "success": false,
  "message": "Invalid credentials",
  "errors": []
}
```

### 3. Refresh Session (`POST /api/v1/auth/refresh`)

Uses the `httpOnly` `refreshToken` cookie (`path: /api/v1/auth`), rotates both tokens, and updates the stored refresh token.

Response (`200 OK`):
```json
{
  "success": true,
  "message": "Session refreshed",
  "data": {
    "user": {
      "id": "660f1c2e9f1b2c0012345678",
      "name": "Elena Rostova",
      "email": "elena@fieldnotes.org",
      "createdAt": "2027-01-01T00:00:00.000Z",
      "updatedAt": "2027-01-01T00:00:00.000Z"
    },
    "accessToken": "<new-jwt-access-token>"
  }
}
```

### 4. Logout (`POST /api/v1/auth/logout`)

Clears the persisted refresh token and expires the `httpOnly` cookie.

Response (`200 OK`):
```json
{
  "success": true,
  "message": "Logout successful",
  "data": null
}
```

### 5. Current User (`GET /api/v1/auth/me`)

Requires header `Authorization: Bearer <accessToken>`.

Response (`200 OK`):
```json
{
  "success": true,
  "message": "Authenticated user retrieved",
  "data": {
    "user": {
      "id": "660f1c2e9f1b2c0012345678",
      "name": "Elena Rostova",
      "email": "elena@fieldnotes.org",
      "createdAt": "2027-01-01T00:00:00.000Z",
      "updatedAt": "2027-01-01T00:00:00.000Z"
    }
  }
}
```
