# Shopora Frontend

Shopora is a React + TypeScript e-commerce frontend built with Vite, React Router, and Tailwind CSS.

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 8 requirement)
- npm

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Environment configuration

Copy `.env.example` to `.env` and update the values for your environment.

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_USE_MOCK_PRODUCTS=true
```

- `VITE_USE_MOCK_PRODUCTS=true`: uses Shopora sample products and the eight imported category datasets. This is the default development mode.
- `VITE_USE_MOCK_PRODUCTS=false`: requests `GET {VITE_API_BASE_URL}/products`. Use this only after the backend endpoint and response contract are ready.

## Main routes

- `/` — Home
- `/categories` — Category overview
- `/categories/:slug` — Category detail and filters
- `/products` — Product listing, search, and sorting
- `/products/:id` — Product details
- `/cart` — Shopping cart
- `/checkout` — Checkout form
- `/contact` — Contact information

## Current integration boundaries

- Cart and wishlist are browser-persisted for the current frontend prototype.
- Product data is mock data until the backend API is enabled.
- Checkout validation is client-side; order creation and payment processing are not connected.
- Product and category images can be supplied as public local assets or absolute cloud URLs through the product/category data.

See `INTEGRATION_NOTES.md` and `FINAL_HANDOVER_GUIDE.md` before connecting the backend.
# test-app-dr