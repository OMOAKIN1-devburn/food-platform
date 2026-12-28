# KitchenLink — Project Progress

**Last updated:** 28 December 2026  
**Project status:** Completed functional demonstration  
**Live demo:** https://kitchenlink-ng.netlify.app  
**GitHub:** https://github.com/OMOAKIN1-devburn/food-platform

## Project overview

KitchenLink is a two-sided online food ordering demonstration platform that brings customer ordering and vendor management together in one application.

Vendors can create individual demo shops, manage their menus and receive customer orders. Customers can browse available meals, place orders and make test payments.

Each shop has its own link, menu, dashboard and order management experience.

All online payments use Paystack test mode. No real money is collected.

---

## Completed features

### 1. Customer experience

- Restaurant storefront and menu browsing.
- Food images, descriptions and prices.
- Category-based menu presentation.
- Shopping cart with quantity controls.
- Checkout and customer information form.
- Online payment through Paystack test mode.
- Payment on delivery option.
- Order confirmation and notification emails.

### 2. Vendor authentication and accounts

- Vendor shop registration.
- Vendor login.
- Password reset functionality.
- Individual vendor shop access.

### 3. Vendor dashboard

- Dashboard overview and order summaries.
- Shop link viewing, copying and sharing.
- Incoming order management.
- Order history.
- Order acceptance and cancellation controls.
- Order status management.
- Menu item creation and editing.
- Menu item deletion and visibility controls.
- Food image uploads.
- Shop information and settings management.

### 4. Order processing

- Shop-specific order numbers.
- Customer order submission.
- Vendor order notifications.
- Order status updates:
  - New
  - Accepted
  - Preparing
  - Out for delivery
  - Delivered
- Customer and vendor email notifications.

### 5. Payments and notifications

- Paystack test-mode integration.
- Payment confirmation flow.
- Email notifications through Nodemailer and Gmail SMTP.
- Customer order emails.
- Vendor new-order notification emails.

### 6. Legal and informational pages

- Privacy policy.
- Terms and conditions.
- Refund information.
- Customer instructions and ordering information.

### 7. Backend and platform functionality

- Supabase integration.
- Prisma 7 database access.
- Database-backed shop and order management.
- Server-side pricing calculations.
- Rate limiting.
- Netlify deployment.

---

## Technology stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS 4
- Supabase
- Prisma 7
- Paystack
- Nodemailer
- Gmail SMTP
- Netlify

---

## Project completion summary

The main KitchenLink demonstration platform has been developed and deployed.

The customer-facing ordering experience and vendor-facing management experience are connected through the application's backend and database.

The project demonstrates the integration of frontend development, authentication, database operations, payment processing in test mode, email notifications and deployment.

---

## Future enhancements

These are optional ideas for future development and are not required to describe the current completed demonstration:

- Automatic cleanup of old demo shops and unused images.
- More advanced menu category management.
- Order notification sounds.
- Customer-facing order tracking.
- A dedicated refund management button.
- Additional account-page backgrounds and header customisation.
- Scheduled payment reconciliation.
- Further image optimisation and load testing.

---

## Important project notes

- All payment transactions are performed in Paystack test mode.
- No real money is collected through the demo.
- Money values are stored in kobo.
- Pricing calculations are handled on the server.
- Payment status is updated only after Paystack verification.
- Environment variables and credentials must remain private.
- The live deployment and local development environment may use the same database, so database changes should be handled carefully.

---

## Deployment

**Hosting:** Netlify  
**Live URL:** https://kitchenlink-ng.netlify.app

KitchenLink is publicly accessible as a demonstration application.

**Project owner:** Olamide Akinola
