# Fullstack setup — House of Seleng

## Architecture

| Layer | Tech |
|-------|------|
| Frontend | Next.js 15, Tailwind |
| Auth | NextAuth (email + password) |
| Database | MongoDB (users, carts, orders) |
| Products | Google Sheet |
| Payments | Razorpay (UPI, cards, netbanking) |

## Quick start

```bash
cp .env.example .env.local
# Fill in AUTH_SECRET, MONGODB_URI, RAZORPAY keys
npm install
npm run dev
```

## Environment variables

See `.env.example`. All of these are required for full checkout:

1. **AUTH_SECRET** — `openssl rand -base64 32`
2. **MONGODB_URI** — [MongoDB Atlas](https://www.mongodb.com/atlas) free cluster
3. **RAZORPAY_KEY_ID** + **RAZORPAY_KEY_SECRET** — [Razorpay Dashboard](https://dashboard.razorpay.com/app/keys) (Test mode for dev)

## User flows

### Sign up / Sign in
- `/register` — create account (stored in MongoDB, password hashed with bcrypt)
- `/login` — sign in with email + password

### Shopping (login required for bag)
- Browse `/shop` without login
- **Add to bag** → redirects to login if not signed in
- `/cart` — view bag (protected)
- `/checkout` — delivery address + Razorpay payment (protected)
- `/checkout/success` — order confirmation
- `/account/orders` — order history

### Delivery details collected at checkout
- Full name, mobile, address lines, city, state, PIN code
- Saved on each order in MongoDB

## MongoDB collections

- `users` — name, email, phone, passwordHash
- `carts` — one cart per user with line items
- `orders` — items, shippingAddress, payment status, Razorpay IDs

## Razorpay test payments

Use [Razorpay test cards](https://razorpay.com/docs/payments/payments/test-card-upi-details/) in Test mode.

## Product catalog

See `docs/GOOGLE_SHEET.md` — share sheet as **Anyone with the link → Viewer**.
