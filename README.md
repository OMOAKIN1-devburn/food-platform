# KitchenLink

Online food ordering for restaurants. Each restaurant gets its own shop link, menu, dashboard and orders.

**Live demo:** https://kitchenlink-ng.netlify.app

**Status:** demo. Payments run in Paystack test mode, so no real money is taken.

## Features

- Customer menu, saved cart and checkout
- Pay online (test) or on delivery
- Vendor sign-up and login, password reset
- Dashboard: orders, status updates, menu editor, photo upload, settings
- Order numbers per shop and order emails
- Server-side pricing and rate limits
- Privacy, terms and refund pages

## Tech

Next.js 16, TypeScript, Tailwind 4, Supabase, Prisma 7, Paystack, Nodemailer (Gmail SMTP), Netlify.

## Run locally

1. `npm install`
2. Create `.env` with your Supabase, database and Paystack test keys, plus `SITE_URL=http://localhost:3000`, `GMAIL_USER` and `GMAIL_APP_PASSWORD`.
3. `npx prisma generate --config prisma7.config.ts`
4. `npm run dev` (or `npm run build` then `npm start`)

Never commit `.env`. If your laptop uses the live database, changes there affect the live site.

## Demo test card

4084 0840 8408 4081, any future expiry, CVV 408.

## Owner

Olamide Akinola, Lagos, Nigeria
haroldburn03@gmail.com | +234 816 694 0771
