# KitchenLink

**A two-sided online food ordering platform connecting customers with restaurant vendors.**

KitchenLink is a functional demonstration platform built with Next.js. It allows vendors to create and manage their own demo shops while customers can browse food menus, place orders and complete demo payments.

Each shop has its own shareable link, menu, vendor dashboard and order management experience.

**Live Demo:** https://kitchenlink-ng.netlify.app

**GitHub Repository:** https://github.com/OMOAKIN1-devburn/food-platform

> **Demo notice:** KitchenLink uses Paystack test mode. Payments are simulated, and no real money is collected.

---

## Screenshots

### Customer storefront

Customers can explore a shop, browse available meals and start placing orders.

![KitchenLink customer storefront](screenshots/storefront.png)

### Checkout and payment

Customers can review their orders, provide their details and choose between online payment and payment on delivery. Online payments use Paystack test mode.

![KitchenLink checkout](screenshots/checkout.png)

### Vendor order management

Vendors can access incoming orders through their dashboard and manage the order process.

![KitchenLink vendor dashboard](screenshots/vendor-dashboard.png)

---

## Features

### Customer experience

- Browse individual restaurant shops through their unique links.
- Explore food menus with images, descriptions and prices.
- Add items to a cart and adjust quantities.
- Review order totals and applicable delivery fees.
- Enter customer and delivery information during checkout.
- Choose online payment or payment on delivery.
- Receive order and payment notification emails.

### Vendor experience

- Create a demo shop through vendor registration.
- Sign in securely and reset forgotten passwords.
- Access a dedicated vendor dashboard.
- View incoming orders and order history.
- Accept and manage customer orders.
- Update order statuses, including preparing, out for delivery and delivered.
- Add, edit, hide and delete menu items.
- Upload food images.
- Customise shop information and settings.
- Configure delivery fees and ordering/payment options.
- Copy and share the shop link with others.

### Platform functionality

- Individual shop links and shop-specific order numbers.
- Database-backed shop, menu and order management.
- Paystack test payment integration.
- Email notifications for customers and vendors.
- Server-side pricing calculations.
- Rate limiting.
- Privacy policy, Terms and Refund pages.

---

## Order flow

1. A customer visits a vendor's shop link.
2. The customer browses the menu and adds items to the cart.
3. The customer proceeds to checkout and submits an order.
4. The customer selects online payment or payment on delivery.
5. For online payments, Paystack processes the transaction in test mode.
6. The order is made available to the vendor through the dashboard.
7. The vendor manages the order and updates its status.
8. Email notifications keep the customer and vendor informed.

---

## Technology stack

| Technology     | Purpose                               |
| -------------- | ------------------------------------- |
| Next.js 16     | Application framework                 |
| React          | User interface                        |
| TypeScript     | Application development               |
| Tailwind CSS 4 | Styling                               |
| Supabase       | Backend services and database hosting |
| Prisma 7       | Database access and ORM               |
| Paystack       | Test payment integration              |
| Nodemailer     | Email notifications                   |
| Gmail SMTP     | Email delivery                        |
| Netlify        | Deployment and hosting                |

---

## Running locally

### Requirements

- Node.js and npm
- Supabase project and database connection
- Paystack test credentials
- Gmail account with an app password for SMTP

### Installation

Clone the repository:

```bash
git clone https://github.com/OMOAKIN1-devburn/food-platform.git
cd food-platform
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root and configure the required Supabase, database, Paystack test and email credentials, together with:

```env
SITE_URL=http://localhost:3000
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=your-gmail-app-password
```

Add the other required environment variables using the names expected by the application.

Generate the Prisma client:

```bash
npx prisma generate --config prisma7.config.ts
```

Start the development server:

```bash
npm run dev
```

To create a production build:

```bash
npm run build
```

To start the production server:

```bash
npm start
```

Open http://localhost:3000 in your browser.

---

## Paystack test mode

KitchenLink uses Paystack test mode for demonstration purposes.

No real payment is collected.

**Demo test card:**

- Card number: `4084 0840 8408 4081`
- Expiry: Any future date
- CVV: `408`

Use the test credentials configured for the application.

---

## Security notes

- Never commit `.env` files or expose API keys, database credentials or SMTP passwords.
- Use test credentials when testing payment functionality.
- Keep payment verification and pricing decisions on the server.
- Do not use real customer payment information when testing the demo.

---

## Project status

KitchenLink is a completed functional demonstration project.

The customer ordering experience, vendor dashboard, shop management, order handling, email notifications and test payment integration are part of the project.

The platform demonstrates how customer ordering and vendor operations can work together in one application.

**Owner:** Olamide Akinola  
**Location:** Lagos, Nigeria  
**Email:** haroldburn03@gmail.com
