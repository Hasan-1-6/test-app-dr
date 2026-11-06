# Shopora frontend — backend handover guide

## 1. Frontend responsibilities

The frontend currently owns page routing, product presentation, client-side product filtering/sorting, cart interactions, wishlist interactions, and checkout form validation.

## 2. Product API

The current frontend requests:

`GET {VITE_API_BASE_URL}/products`

The response may be either a JSON array or an object with a `products` array. Each product must use the following shape (field names are case-sensitive):

```json
{
  "id": "product-1001",
  "name": "Wireless Headphones",
  "description": "Over-ear wireless headphones",
  "price": 2499,
  "originalPrice": 3499,
  "image": "https://cdn.example.com/products/headphones.webp",
  "category": "Electronics",
  "rating": 4.7,
  "reviewCount": 128,
  "stock": 24,
  "bestseller": true,
  "brand": "Example Audio",
  "subcategoryId": "headphones",
  "categorySlug": "electronics",
  "searchKeywords": "bluetooth audio wireless",
  "freeDeliveryMin": 999
}
```

Required fields: `id` (string), `name`, `description`, `price` (number), `image` (string), `category`, `rating` (number), `reviewCount` (number), and `stock` (number).

Optional fields used by category browsing: `originalPrice`, `bestseller`, `brand`, `unit`, `subcategoryId`, `categorySlug`, `searchKeywords`, and `freeDeliveryMin`.

Category detail pages depend on `categorySlug` and `subcategoryId`. If either is missing, those products will not appear in the corresponding category/subcategory view. Confirm the exact category and subcategory slugs with the backend team.

## 3. Image delivery

The `image` field should contain a stable, publicly readable HTTPS URL (or a path served by the deployed frontend). Prefer backend-managed cloud storage/CDN URLs for production. Do not store binary image data as a base64 string in the product response.

The frontend includes a fallback component for missing or failed images. A fallback prevents broken-image icons; it does not replace real product photography.

## 4. Environment switch

Development/mock mode:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_USE_MOCK_PRODUCTS=true
```

Backend mode (after endpoint verification):

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_USE_MOCK_PRODUCTS=false
```

The Vite environment variables are public client-side configuration. Never put database passwords, JWT signing secrets, cloud secret keys, or other private credentials in `VITE_*` variables.

## 5. Not yet connected

- Authentication and account-specific wishlist synchronization.
- Server-side cart persistence.
- Order creation and order history.
- Payment gateway processing.
- Contact form submission/ticket creation.
- Image upload administration.

These require backend endpoints and should be integrated against the backend team's agreed API contract.

## 6. Handover checks

1. Confirm the backend base URL and CORS allow the frontend origin.
2. Confirm `GET /products` response shape and numeric field types.
3. Confirm product IDs are stable strings and unique.
4. Confirm `categorySlug` and `subcategoryId` values match the frontend category catalog.
5. Confirm image URLs return successful responses and correct content types.
6. Set `VITE_USE_MOCK_PRODUCTS=false` only after the API is reachable.
7. Run `npm run build` and test the deployed routes, including direct refresh on `/categories/electronics` and `/products/:id`.
