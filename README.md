# ACCOUNTPRO — Starter Project

A fresh Cloudflare Pages + Worker + D1 starter for a single-business accounting system.

## Included in this first build
- Responsive black & gold dashboard shell
- Admin/staff login screen UI (authentication API is the next implementation step)
- Manual company profile, invoice, GST settings and customer/product forms
- D1 database schema for users, roles, company settings, customers, suppliers, products,
  invoices, invoice items, payments, expenses, stock movements, payroll and audit logs
- Cloudflare Worker API starter with health check and safe JSON responses

## Important
This is the **foundation build**, not yet a production-ready accounting system.
Do not enter real customer, GST, payroll, or financial data until authentication,
permissions, validation, backups and accounting calculations are implemented and tested.
The login screen in this build is a UI placeholder; it does not authenticate users yet.

## Deploy on Cloudflare (mobile-friendly path)
1. Create a folder named `accountpro` on your device and extract this ZIP.
2. In Cloudflare Dashboard, create a **D1 database** named `accountpro-db`.
3. Open the D1 database and run the SQL in `schema.sql`.
4. Create a Worker named `accountpro-api` and upload/deploy the contents of `src/worker.js`
   using the Cloudflare dashboard editor, or deploy with Wrangler from a computer.
5. Add a D1 binding named `DB` pointing to `accountpro-db`.
6. Create a Pages project for the `public` folder, then connect the API Worker using a
   Pages Function/proxy in the next deployment step. For this starter, the UI works
   locally as a static preview; API integration is intentionally not wired yet.

## Project structure
- `public/index.html` — dashboard UI
- `public/styles.css` — responsive dark/gold theme
- `public/app.js` — navigation and manual form interactions
- `src/worker.js` — Worker API health endpoint starter
- `schema.sql` — D1 schema
