# Raco AI Backend Assessment

Full-stack e-commerce assessment project with:

- a React + Vite frontend
- an Express + PostgreSQL backend
- role-based admin and user dashboards
- Stripe and bKash payment integration

## Overview

This project implements a simple e-commerce flow:

- users can register and log in
- users can browse products and add them to a local cart
- users can place an order from the cart
- users can pay with Stripe or bKash
- admins can manage products and categories and view user/product counts

The app is split into two main folders:

- `client/` for the React frontend
- `server/` for the Express API, database access, and payment processing

## Tech Stack

### Frontend

- React 19
- React Router
- Vite
- Tailwind CSS
- React Toastify
- Stripe React SDK

### Backend

- Node.js
- Express
- PostgreSQL
- `pg`
- JWT authentication
- `bcrypt`
- Stripe SDK

## Project Structure

```text
.
├── client
│   ├── src
│   │   ├── components
│   │   ├── context
│   │   ├── layouts
│   │   ├── pages
│   │   └── routes
├── server
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── payments
│   │   ├── config
│   │   ├── services
│   │   ├── strategies
│   │   └── webhooks
│   ├── routes
│   ├── seed
│   └── utils
└── postman
```

## Key Features

### Authentication

- user registration
- user login
- refresh-token based session restoration
- logout
- role-based route protection for `admin` and `user`

### User Flow

- browse products
- maintain a cart in React context
- create orders
- pay with Stripe card flow
- pay with bKash redirect flow

### Admin Flow

- dashboard with user and product totals
- create, view, edit, and delete products
- create and view categories
- view user list

### Payments

#### Stripe

- creates a Payment Intent
- confirms payment in the frontend with Stripe Elements
- receives webhook updates at `/webhooks/stripe`
- stores payment data in the `payments` table with:
  - `provider = "stripe"`
  - `transaction_id = payment_intent.id`
  - `status = pending | success | failed`

#### bKash

- creates a checkout session from the backend
- redirects the user to the bKash checkout page
- handles callback at `/api/payments/bkash/callback`
- executes and queries payment in the callback flow
- stores payment data in the `payments` table with:
  - `provider = "bkash"`
  - `transaction_id = paymentID`
  - `status = pending | success | failed`

## Frontend Routes

### Public

- `/auth/login`
- `/auth/register`

### User

- `/user/dashboard`
- `/user/products`
- `/user/cart`
- `/user/payment/:id`

### Admin

- `/admin/dashboard`
- `/admin/products`
- `/admin/products/create`
- `/admin/products/edit/:id`
- `/admin/categories`
- `/admin/categories/create`
- `/admin/profile`
- `/admin/users`

## Backend API Overview

All standard API routes are mounted under `/api`.

### Auth

- `POST /api/register`
- `POST /api/login`
- `POST /api/refresh`
- `POST /api/logout`
- `GET /api/users`
- `GET /api/users/length`

### Products

- `POST /api/create-product`
- `GET /api/products`
- `GET /api/products/length`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Categories

- `POST /api/create-category`
- `GET /api/categories`
- `GET /api/categories/:id`

### Orders

- `POST /api/create-order`
- `GET /api/order-items/:id`

### Payments

- `POST /api/create-payment`
- `GET /api/payments/bkash/callback`
- `POST /webhooks/stripe`

## Environment Variables

### Client

Create `client/.env` with:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

### Server

Create `server/.env` with:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=your_password

ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

BKASH_USERNAME=your_bkash_username
BKASH_PASSWORD=your_bkash_password
BKASH_APP_KEY=your_bkash_app_key
BKASH_APP_SECRET=your_bkash_app_secret
BACKEND_URL=your_public_backend_url

SEED_ADMIN_NAME=Admin User
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=admin12345
```

## Environment Configuration Guide

This project uses separate environment configuration for local frontend, deployed frontend, and backend callback/webhook support.

### Client Environment

For local development:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

For production deployment, this project uses `client/.env.production`.

Example:

```env
VITE_API_URL=https://trance-heroism-garter.ngrok-free.dev/api
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

### Server Environment

The backend uses:

- database settings
- JWT secrets
- Stripe credentials
- bKash credentials
- frontend allowlist for CORS
- public backend URL for payment callback flow

Important backend environment values:

```env
BACKEND_URL=https://trance-heroism-garter.ngrok-free.dev
FRONTEND_URL=http://localhost:5173,https://ecommerce-backend-task-nine.vercel.app
```

Meaning:

- `BACKEND_URL` is used by bKash callback generation
- `FRONTEND_URL` is used by backend CORS validation

## Local ngrok Setup

This project used a local ngrok tunnel so the backend running on port `5000` could be reached publicly for:

- bKash callback testing
- Stripe webhook/public integration testing
- frontend deployment access from Vercel

### Command Used

```bash
ngrok http 5000
```

### Public URL Used

```text
https://trance-heroism-garter.ngrok-free.dev
```

### Where That URL Is Used

In `server/.env`:

```env
BACKEND_URL=https://trance-heroism-garter.ngrok-free.dev
```

In `client/.env.production`:

```env
VITE_API_URL=https://trance-heroism-garter.ngrok-free.dev/api
```

### Local ngrok Notes

- if ngrok gives you a new URL, update both `server/.env` and `client/.env.production`
- restart the backend after changing backend environment variables
- rebuild/redeploy the frontend after changing client environment variables
- if browser requests fail through ngrok, the ngrok browser warning/interstitial may need to be bypassed

## Getting Started

### 1. Install dependencies

From the project root:

```bash
cd client
npm install

cd ../server
npm install
```

### 2. Prepare PostgreSQL

Create a PostgreSQL database named:

```text
ecommerce_db
```

The backend expects tables for:

- `users`
- `categories`
- `products`
- `orders`
- `order_items`
- `payments`

Note:
This repository currently contains models and seeders, but no committed SQL migration system. You will need your database schema in place before running the app.

### 3. Run seeders

From `server/`:

```bash
npm run seed
```

Available seeder commands:

```bash
npm run seed
npm run seed:admin
npm run seed:products
```

By default this creates or updates:

- an admin user
- sample products from `server/seed/products.json`

### 4. Start the backend

From `server/`:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

### 5. Start the frontend

From `client/`:

```bash
npm run dev
```

The frontend usually runs on:

```text
http://localhost:5173
```

## Payment Setup Notes

### Stripe

To test Stripe webhooks locally, use Stripe CLI and forward events to:

```text
http://localhost:5000/webhooks/stripe
```

Make sure the webhook secret in `server/.env` matches the forwarding source you are using.

### bKash

bKash callback handling depends on:

- a reachable `BACKEND_URL`
- the callback route:

```text
/api/payments/bkash/callback
```

For local development, this usually means exposing the backend with a tunnel such as ngrok and setting:

```env
BACKEND_URL=https://your-ngrok-domain
```

## Current Architecture Notes

- frontend authentication state is stored in React context
- cart state is stored locally in React context
- backend payment processing uses a strategy pattern:
  - `StripeStrategy`
  - `BkashStrategy`
- Stripe status updates are handled by webhook
- bKash status updates are handled by callback + execute/query flow
- payment rows are created as `pending` and then updated by provider callback/webhook

## Postman

There is a `postman/` folder in the repository that can be used to test API endpoints manually.

## Known Gaps

- no automated tests are included yet
- no migration system is committed yet
- no Docker setup is committed yet
- some files and naming conventions are still in progress and could be cleaned further

## Author

Syed Fahad Mahmud
