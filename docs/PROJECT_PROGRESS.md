# Project Progress

## Decisions

- One Next.js app (App Router, src dir, Next 16, Cache Components on), strict TypeScript, Tailwind 4, npm
- Supabase for Postgres, auth and storage; Prisma 7 for all DB access
- Money stored in kobo (order totals use BigInt, so no order is rejected for size)
- Payment status and order status are separate fields
- Every dashboard page and server action calls requireVendor() and filters by the vendor's id (vendor isolation)
- Customer menu is cached (src/lib/shop.ts); dashboard edits clear the cache with updateTag
- Paystack in Phase 7 (test mode first); Netlify hosting
- Only add dependencies when a phase needs them
- Windows, PowerShell, project at Documents\CODING\food-platform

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

## Next

- Public demo mode (after 6A-6C are confirmed working):
  - Sign-up page, Supabase email confirmation off for demo accounts
  - Auto-created demo shop per sign-up with a copy of the sample menu
  - Customer pages under /shop/[slug] with a separate cart per shop (Akin Kitchen stays at /)
  - Auto-delete old demo shops
- Phase 7: Paystack test payments, verify, signed idempotent webhook; pay on delivery
- Phase 8: email sending (Resend), new-order notifications, forgot password with emailed code, shop open/closed and delivery fee settings
- Phase 9: rate limits (especially public sign-up), validation, vendor isolation tests
- Phase 10: Netlify deployment, SEO, sitemap, QR code, Search Console
- Phase 11: 3D character (lazy-loaded, fallback, reduced motion)

## Visual polish (after the roadmap)

- Login and dashboard: dashboard gets a soft sand background and thin accent line
- Cart and checkout: forms on solid white cards, faint pattern or blurred low-opacity food photo in the page background
- Order confirmation page: 3D character here in Phase 11
- Under the food sections: very light textured background
- No splash screen

## Ideas to add before publishing

- Category management in the dashboard (add, rename, reorder)
- Sound or badge alert for new orders
- Customer order tracking page (order number and status)
- Privacy policy, terms and refund pages
- Real logo, favicon and share image
- Custom domain
- Speed, mobile and accessibility check before launch
- Supabase free projects can pause when unused: check before every vendor demo
- Remove unused photos from Storage when items are deleted or photos replaced
- Load test with k6 after deploying to the netlify.app address
- Open Graph (share) image so shared links show a preview
- Add more suggestions here as we think of them

## Known risks

- Database connection can drop on a weak connection or VPN; the site falls back to the sample menu, but ordering needs the database
- Free email limits (Supabase default sender): real sending needs Resend and a domain (Phase 8)

## Publish

- After Phase 10: deploy, test a real order end to end, then show vendors
