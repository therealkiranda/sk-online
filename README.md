# SK Online — Customer Demonstration Store

A mobile-first SK Online storefront based on the approved visual mockup. It includes a product page for Meta Facebook Ads Credit ($20 USD), a simulated PayPal-style checkout, customer order lookup, a simulated PayPal checkout, and a customer-facing payment confirmation page.

## Demo-only behaviour

- No PayPal SDK, API credentials, payment request, or real charge is used.
- Submitting checkout displays **Payment successful** (demo) and creates a customer order confirmation.
- Every new order starts with **Payment: Successful · Demo** and **Order: Pending**.
- Customers can track an order using the order number or checkout email.
- Orders are saved in the current browser's `localStorage`. They are not shared between browsers/devices and are not stored on a server.
- No Meta/Facebook advertising credit is delivered by this demonstration.

Do not use this demo to accept real customer payments or store real customer information.

## Run locally

Requirements: Node.js 20 or newer.

```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy. `vercel.json` includes SPA routing rewrites.

Or use the included script after authenticating with Vercel CLI:

```bash
chmod +x scripts/deploy-vercel.sh
./scripts/deploy-vercel.sh
```

## Demo pages

- Storefront: `/` (or `#/`)
- Payment success and order confirmation: `/#/success` (shown after demo checkout)
- Track order: `/#/track`

## GitHub quick start

```bash
git init
git add .
git commit -m "Initial SK Online demo storefront"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/sk-online-demo.git
git push -u origin main
```
