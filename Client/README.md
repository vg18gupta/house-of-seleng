# House of Seleng

Fullstack e-commerce for **House of Seleng** — Assamese Mekhela Sador, Kurti, and Seleng.

- Instagram: [@house_of_seleng](https://www.instagram.com/house_of_seleng/)
- Tagline: *from Assam's looms to your wardrobe*

## Run locally

```bash
cp .env.example .env.local
# Add AUTH_SECRET, MONGODB_URI, RAZORPAY keys (see docs/FULLSTACK.md)
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Features

- **Products** from Google Sheet (see `docs/GOOGLE_SHEET.md`)
- **User accounts** — register, login (MongoDB + bcrypt)
- **Cart** — saved per user in MongoDB (login required)
- **Checkout** — delivery address form (name, phone, address, city, state, PIN)
- **Payments** — Razorpay (UPI, cards, netbanking)
- **Order history** — `/account/orders`

Full setup guide: **`docs/FULLSTACK.md`**

## Customize

1. **WhatsApp** — `src/lib/brand.ts` (`whatsappNumber`)
2. **Products** — [Google Sheet](https://docs.google.com/spreadsheets/d/11FbAiEL1tgDHSFYxAiSlRL3egDhsoPpbe4M4GrqgBVg/edit) (share as Viewer)
3. **Logo** — replace `public/logo.jpg`
4. **Deploy** — Vercel + MongoDB Atlas + Razorpay live keys

## Stack

Next.js 15 · Tailwind · MongoDB · NextAuth · Razorpay · Google Sheets
