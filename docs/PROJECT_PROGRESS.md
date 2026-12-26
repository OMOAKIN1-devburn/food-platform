# KitchenLink: Project Progress

Last updated: 26 December 2026
Live site: https://kitchenlink-ng.netlify.app
Repo: github.com/OMOAKIN1-devburn/food-platform

## What it is

A food ordering platform for restaurants. Each vendor gets their own shop link, menu, dashboard and orders. It will be used as a demo when pitching restaurants.

## Built with

Next.js 16 (App Router, Cache Components), TypeScript, Tailwind 4, Supabase (database, login, photo storage), Prisma 7, Paystack (test mode), Gmail SMTP with Nodemailer, Netlify.

## Done

- [x] Phase 1: setup and design system
- [x] Phase 2: homepage and menu
- [x] Phase 3: saved cart, checkout, totals, mobile cart bar
- [x] Phase 4: database, seeded menu, server-side totals, saved orders
- [x] Phase 5: vendor login and protected dashboard
- [x] Polish: brighter photos, larger text, hero contrast, typeable quantity
- [x] Phase 6A: customer pages read the menu from the database
- [x] Phase 6B: orders page, status buttons, auto-refresh, delete finished orders
- [x] Phase 6C: menu editor and photo upload
- [x] Demo mode: sign-up creates a shop with its own link and cart
- [x] Phase 7: Paystack test payments, verification, webhook, audit trail
- [x] Phase 8: kitchen settings, new-order badge, forgot password
- [x] Phase 9: rate limits and cart cap
- [x] Netlify deployment, environment variables fixed, site working
- [x] Supabase Site URL and Redirect URLs
- [x] Paystack webhook address added (charge.success)
- [x] Gmail SMTP set up in Supabase
- [x] Checkout now returns form validation errors
- [x] New-order email to the vendor (confirmed for online payment)

## Code added: finish testing, then push

- [ ] Customer "order received" email (only if an email is typed at checkout)
- [ ] Vendor email on pay on delivery
- [ ] Footer shows the right shop (not always Akin Kitchen)
- [ ] Category row moves and can be swiped on a phone
- [ ] Bigger text for phone "Desktop site" mode
- [ ] Share image and sitemap
- [ ] Daily Supabase keep-awake (route and Netlify scheduled function)

## Next, in order

1. Run `npm run build`, then `npm start`, and test the list above.
2. Add `GMAIL_USER` and `GMAIL_APP_PASSWORD` on Netlify if not added yet. Check `SITE_URL` is the Netlify address there.
3. Push: `git add src netlify docs package.json package-lock.json`, commit, `git push`.
4. On the live site: test sign-up, both payment types, emails, forgot password, and speed on a phone.
5. Check `/sitemap.xml` and `/api/keep-awake` open. In Netlify, check the keep-awake function is listed.
6. Search Console: add the site, verify with the HTML file in `public`, push, submit `sitemap.xml`.
7. Phase 11: 3D character (loaded only when needed, fallback image, reduced motion).

## Before showing vendors

- [ ] Privacy, terms and refund pages
- [ ] Real logo, favicon and share image
- [ ] Choose the delivery fee for new demo shops
- [ ] Remove "sample data" wording where it looks wrong
- [ ] Check every page on phone, tablet and laptop
- [ ] Open the site before each demo

## Later

- Auto-delete old demo shops and unused photos
- Category management, order sound, order tracking, refund button
- Hover effects and better page backgrounds
- Header and footer on login, sign-up and forgot-password pages
- Weekly comparison of paid orders with Paystack
- Image optimisation and load testing

## For a paying client

- Own domain and a proper email service
- Paystack live keys, business verification, split payments per vendor

## Rules to keep

- Money is stored in kobo. The server decides every price.
- Every dashboard page and action checks the vendor and filters by vendor id.
- An order is marked paid only after verifying with Paystack.
- Secrets stay in `.env` and Netlify, never in Git, chat or photos.
- Laptop `.env` keeps `SITE_URL` as localhost.
- A shop's link never changes.

## Known limits

- Laptop and live site share one database: deleting locally deletes live.
- Each production deploy uses 15 Netlify credits, so test locally first.
- Gmail has a daily sending limit and mail may land in spam.
- npm reported 5 vulnerabilities: review them, and don't run `npm audit fix --force` blindly.
- Demo test card: 4084 0840 8408 4081, any future expiry, CVV 408.
