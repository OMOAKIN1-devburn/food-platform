# Project Progress

## Decisions

- One Next.js app (App Router, src dir, Next 16, Cache Components on), strict TypeScript, Tailwind 4, npm
- Supabase for Postgres, auth and storage; Prisma 7 for all DB access
- Money stored in kobo (order totals use BigInt, so no order is rejected for size)
- Payment status and order status are separate fields
- Every dashboard page and server action calls requireVendor() and filters by the vendor's id (vendor isolation)
- Customer menu is cached (src/lib/shop.ts); dashboard edits clear the cache with updateTag
- Paystack for payments (test keys only in demo mode); Netlify hosting
- Only add dependencies when a phase needs them
- Windows, PowerShell, project at Documents\CODING\food-platform
- Demo design: the main address opens the sign-up page. Every kitchen, including Akin Kitchen, lives at /shop/[slug]. One person is both vendor and customer for the demo
- Each shop has its own cart (storage key per slug) and orders go only to the shop in the link
- The shop owner sees a "Back to dashboard" bar on their own shop pages; real customers never see it
- A shop's slug never changes (it would break shared links and carts); the kitchen name can change in Settings
- Git repo: GitHub account OMOAKIN1-devburn, repo food-platform; .env is ignored by .gitignore
- Payments: the secret key lives only in .env (PAYSTACK_SECRET_KEY), never in chat, screenshots or Git
- A payment has a unique reference; the amount always comes from the server; an order is marked paid only after asking Paystack (verify), either by the return page or the webhook, whichever comes first
- Every verification and webhook result is stored in PaymentEvent (audit trail)
- Online orders stay hidden from the vendor until paid; pay-on-delivery orders show at once (src/lib/orders.ts)
- Refunds are manual for now: the shop owner refunds in the Paystack dashboard
- Demo test card: 4084 0840 8408 4081, any future expiry, CVV 408, no PIN or OTP (shown on the checkout page)
- Forgot password uses an emailed link: the link must be opened in the same browser and on the same device that asked for it (a localhost link only opens on the laptop)
- Supabase's built-in email only sends to project team members and is very limited, so emails to real users need custom SMTP and a verified domain (netlify.app cannot be used for email)

## Done

- Phase 1: setup and design system
- Phase 2: homepage and menu (photos, fonts, hero, categories, popular items, footer)
- Phase 3: persisted cart, validated checkout, totals, mobile View cart bar
- Phase 4: Supabase database, Prisma schema and migrations, seeded menu, server-side totals, orders saved
- Phase 5: Supabase Auth, proxy.ts route protection, login with show/hide password, protected dashboard, vendor linked by Vendor.authUserId
- Polish: brighter photos, larger readable text, hero contrast, typeable quantity up to 9999
- Phase 6A: customer pages read the menu from the database (src/lib/shop.ts, cached)
- Phase 6B: dashboard Orders page, status buttons, auto-refresh every 20 seconds, delete finished orders
- Phase 6C: menu editor (add, edit, hide, delete) and photo upload to Supabase Storage
- Public demo mode Part 1: sign-up page, demo shop auto-created per sign-up with a copy of the sample menu, Supabase email confirmation off for demo accounts
- Public demo mode Part 2: separate cart per shop, all customer pages under /shop/[slug], main address opens sign-up, View my shop and Copy shop link on the dashboard, Back to dashboard bar for the owner
- Phase 7: Paystack test payments (Payment and PaymentEvent tables, payment start, verify on return page, signed webhook route with duplicate protection, unpaid online orders hidden from the dashboard). Webhook still to be tested after deploying

## In progress (code is in place, finish testing)

- Phase 8A: Kitchen settings page (name, headline, contact, hours, open/closed, delivery and service fee, pay on delivery). Test: change a fee and save, close the shop and try to order, rename the kitchen, then set everything back
- Phase 8B: new-order badge on the Orders tab. Test: place a pay-on-delivery order and watch the red number appear and clear
- Phase 8C: forgot password (pages /forgot-password, /auth/confirm, /reset-password, link on the login page). Test on the laptop in one browser: send the link, open the newest email in that same browser, set a new password, log in. Works only for the Supabase project owner's email until custom SMTP is set up

## Next

- Auto-delete old demo shops
- Choose the starting delivery fee for new demo shops (src/app/signup/actions.ts)
- Phase 9: rate limits (especially public sign-up), validation, vendor isolation tests
- Phase 10: buy a domain; Netlify deployment (run prisma generate during the build, since src/generated/prisma is not on GitHub); add the Netlify address to Supabase Site URL and Redirect URLs; set the Paystack webhook address to https://<site>/api/paystack/webhook and test one payment; Resend + custom SMTP in Supabase; new-order emails to vendors (Phase 8D); SEO, sitemap, QR code, Search Console
- Phase 11: 3D character (lazy-loaded, fallback, reduced motion)

## Visual polish (after the roadmap)

- Hover effects: replace the repeated orange/white hover with a distinct effect for buttons, cards, menu rows and links
- Login and dashboard: dashboard gets a soft sand background and thin accent line
- Cart and checkout: forms on solid white cards, faint pattern or blurred low-opacity food photo in the page background
- Order confirmation page: 3D character here in Phase 11
- Under the food sections: very light textured background
- Header and footer on the login, sign-up and forgot-password pages (they have none now)
- No splash screen

## Ideas to add before publishing

- Category management in the dashboard (add, rename, reorder)
- Sound alert for new orders (the badge is done in 8B)
- Customer order tracking page (order number and status)
- Refund button in the dashboard (owner approves, status REFUNDED, who and when)
- Weekly check of paid orders against Paystack's transaction list
- Privacy policy, terms and refund pages
- Real logo, favicon and share image
- Custom domain
- Speed, mobile and accessibility check before launch (test with npm run build and npm start, then on the netlify.app address, then on a phone)
- Cloud image hosting / CDN (Cloudinary or Supabase image transforms) for food photos and page backgrounds
- Supabase free projects can pause when unused: check before every vendor demo
- Remove unused photos from Storage when items are deleted or photos replaced
- Load test with k6 after deploying to the netlify.app address
- Open Graph (share) image so shared links show a preview
- Real money for client projects: Paystack live keys, business verification, subaccounts / split payments so each vendor is paid into their own account
- Add more suggestions here as we think of them

## Known risks

- Database connection can drop on a weak connection or VPN; the site falls back to the sample menu, but ordering needs the database
- Supabase default email is test-only (team members only, a few emails per hour): forgot password and sign-up emails will not reach other people until custom SMTP and a domain are set up (Phase 10)
- A reset link made on localhost cannot be opened on a phone; use the laptop until the site is deployed
- npm run dev is slow on this laptop (Next warns "Slow filesystem detected": project is inside the OneDrive-synced Documents folder). Judge real speed on a production build or Netlify, not on dev mode
- Paystack cannot reach localhost, so the webhook can only be tested after deploying
- Firefox autofills saved logins on localhost; use a private window for demos

## Publish

- After Phase 10: deploy, test a real order end to end, then show vendors
