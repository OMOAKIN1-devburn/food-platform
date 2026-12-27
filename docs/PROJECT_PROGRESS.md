# KitchenLink: Project Progress

Last updated: 28 December 2026
Live: https://kitchenlink-ng.netlify.app
Repo: github.com/OMOAKIN1-devburn/food-platform

## Done and seen working

- Menu, cart, checkout, database, vendor login and dashboard
- Menu editor, demo shops, Paystack test payments, password reset
- Netlify deployment
- Order emails and per-shop order numbers
- Privacy, terms and refund pages, favicon

## Code given, confirm after build and push

- [ ] Fuller order emails and password suggestions
- [ ] Button effects, skeletons, blurred login photo
- [ ] Instant order status, faster sign-up, longer shop cache
- [ ] Logo and share image
- [ ] Legal links with icons and Back button, all devices
- [ ] Delivery fee N1,000 for new shops
- [ ] "Demo shop" footer wording
- [ ] Canonical tags, noindex for other demo shops, sitemap

## Next

1. `npm run build`, `npm start`, test
2. Push once
3. Test the live site, share preview on WhatsApp
4. Search Console: Validate fix for /signup
5. Open the site before each demo

## Later

- Auto-delete old demo shops and unused photos
- Category management, order sound, order tracking, refund button
- Backgrounds and headers on account pages
- Weekly payment check, image and load testing

## For a paying client

- Own domain and email service
- Paystack live keys, business verification, split payments
- Lawyer check of legal pages

## Rules

- Money stored in kobo; the server decides prices
- Dashboard actions filter by vendor id
- Mark paid only after Paystack verification
- Keep secrets out of Git, chat and photos
- Laptop and live share one database
- Each production deploy uses 15 Netlify credits
