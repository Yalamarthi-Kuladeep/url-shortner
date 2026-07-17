# ShortStack - MERN URL Shortener

ShortStack is a production-style URL shortener built with MongoDB, Express.js, React, Node.js, Mongoose, JWT authentication, Tailwind CSS, Axios, React Router, and React Hook Form.

## Features

- Register, login, JWT authentication, and protected routes
- bcrypt password hashing
- Base62 short code generation with duplicate prevention
- Custom aliases
- URL validation before saving
- Redirect route with click tracking
- Expired URL handling with `410 Gone`
- User dashboard with pagination, newest-first sorting, search, and expired filtering
- URL analytics with click count, creation date, expiry date, short URL, and QR code
- Create, update, and delete URLs
- Recent activity and user statistics
- Copy-to-clipboard, QR code rendering, loading skeletons, toast notifications, dark mode, and responsive UI
- Helmet, CORS, rate limiting, input validation, XSS protection, Mongo sanitize, centralized errors

## Tech Stack

Backend: Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs, Express Validator, Helmet, CORS, express-rate-limit.

Frontend: React with Vite, React Router, Axios, Tailwind CSS, React Hook Form, React Hot Toast, React QR Code, Lucide icons.

## Folder Structure

```text
url-shortener/
├── client/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── hooks/
│   ├── context/
│   └── utils/
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── config/
│   └── server.js
└── README.md
```

## Installation

```bash
cd url-shortener
npm run install:all
```

Create environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

Start MongoDB locally, then run the API and client in separate terminals:

```bash
npm run dev:server
npm run dev:client
```

API: `http://localhost:5000`

Client: `http://localhost:5173`

## Environment Variables

### Server

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development` or `production` |
| `PORT` | Express server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Long random JWT signing secret |
| `JWT_EXPIRES_IN` | JWT lifetime, for example `7d` |
| `CLIENT_URL` | React app URL for CORS |
| `BASE_URL` | Public API base URL used to build short URLs |
| `RATE_LIMIT_WINDOW_MS` | Rate limit window in milliseconds |
| `RATE_LIMIT_MAX` | Max requests per window |

### Client

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | API URL, for example `http://localhost:5000/api` |
| `VITE_BASE_URL` | Public redirect base URL |

## API Documentation

All protected routes require:

```http
Authorization: Bearer <jwt>
```

### Health

```http
GET /api/health
```

### Auth

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Kuldeep",
  "email": "kuldeep@example.com",
  "password": "password123"
}
```

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "kuldeep@example.com",
  "password": "password123"
}
```

```http
GET /api/auth/me
```

### URLs

```http
POST /api/url
Content-Type: application/json

{
  "originalUrl": "https://example.com/a-long-url",
  "customAlias": "portfolio",
  "expiryDate": "2026-12-31T23:59:59.000Z"
}
```

```http
GET /api/url/my?page=1&limit=10&search=portfolio&expired=false
```

```http
GET /api/url/stats
```

```http
GET /api/url/:id
```

```http
PUT /api/url/:id
Content-Type: application/json

{
  "originalUrl": "https://example.com/updated",
  "expiryDate": null
}
```

```http
DELETE /api/url/:id
```

### Redirect

```http
GET /:shortCode
```

Responses:

- `302 Found` redirects to the original URL and increments clicks
- `404 Not Found` when no URL exists
- `410 Gone` when the URL is expired

## Screenshots

Add screenshots here:

- Home page
- Login and Register
- Dashboard
- Analytics page
- Dark mode mobile view

## Future Improvements

- Per-link click event history with device and referrer metadata
- Password reset and email verification
- Team workspaces and shared link ownership
- CSV export for analytics
- Admin panel for abuse monitoring
- Automated tests with Vitest, Supertest, and React Testing Library
