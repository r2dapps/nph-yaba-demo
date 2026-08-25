# NPH / YABA member portal

Clickable demonstration for NPH / YABA stakeholders.

Sample organisations and people only. Checkout does not take real payment.

**Live:** https://r2dapps.github.io/nph-yaba-demo/  
**Source:** https://github.com/r2dapps/nph-yaba-demo

## What to show in a meeting

1. Open the live link (or run locally).
2. Sign in as **Nina Campbell** (Super Admin). MFA demo code **246801**. Open **Security** for the permission matrix and custom roles (example: Trade Officer).
3. Switch persona (header) to **Aisha Begum** (Company Admin) — staff-only notes stay hidden; **Security** shows her organisation seats.
4. Switch to **Fatima Al-Mansoor** (Finance) — plans are view-only; refunds stay available.
5. Switch to **Sam Thornton** (Read-only) — menus visible, complete/send/edit buttons hidden.
6. Switch to **James Fletcher** (Member) — directory, shop, introduction request.
7. Toggle **£ GBP / ₹ INR** in the top bar.

Say clearly: this is the prototype. Production will sit on a UK host with NPH/YABA’s Stripe and Razorpay accounts.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Publish an update to the live site

```bash
npm run build
```

Then deploy the `dist` folder to the `gh-pages` branch (or run `deploy-gh-pages.bat` on Windows).

GitHub → **Settings → Pages** → branch **`gh-pages`** → folder **`/`**.

## Stack

React, TypeScript, Vite. Data is in-memory (seeded), not a live database.
