# SK Online — Customer Demo Store

Mobile-first Vite + React storefront for a $20 Meta Facebook Ads Credit product demonstration.

## Demo-only checkout
- PayPal is simulated; no payment is requested and no money is charged.
- The demo confirmation says **Payment successful (demo)** and creates an order with **Pending** fulfillment status.
- Orders are stored in the current browser's localStorage only; they are not shared across devices or browsers.
- No advertising credit is delivered by this demo.

## Local setup
Requires Node.js 20+.

```bash
chmod +x install.sh
./install.sh
npm run dev
```

## Vercel
Import this repository into Vercel. Select **Vite**, use `npm run build` and output directory `dist`. `vercel.json` includes SPA rewrites.

## Important
This is a visual/customer-flow demonstration, not a production payment or order-management system. Do not collect real customer data or represent demo payments as actual transactions.
