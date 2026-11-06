# Shopora category integration notes

## What was integrated

- Imported the eight category datasets from the teammate's FreshCart ZIP: Electronics, Fashion, Home & Kitchen, Beauty, Sports & Fitness, Toys & Games, Grocery, and Daily Need.
- Kept Shopora's existing React Router, Header, Footer, product card, product details, cart state, checkout, and localStorage cart persistence.
- Added `/categories/:slug` category detail routes while retaining `/categories` as the category overview.
- Added subcategory selection, keyword search, price range, brand, specific-product, customer-rating, wishlist-only, and sorting filters.
- Added a shared, localStorage-persisted wishlist using Shopora product IDs.
- Adapted teammate numeric IDs to stable string IDs prefixed by category slug (for example `electronics-101`).
- Added optional category metadata to the existing Shopora Product interface rather than replacing its required fields.

## Mock data and images

The category datasets are currently demo/mock data. `VITE_USE_MOCK_PRODUCTS` defaults to mock mode in `src/services/productApi.ts`, and mock mode returns the original Shopora sample products plus the eight category datasets.

The teammate ZIP did not contain the referenced `public/images/products` or `public/images/categories` folders. To avoid broken image paths, integrated products use their supplied subcategory photography until real product image assets or backend image URLs are provided. Product stock is currently set to a demo value of 25 for imported category products; it must be replaced by inventory values from the backend.

## Backend handoff contract

When the backend team connects the product API, each product response should continue to satisfy the existing Shopora fields:

- `id` (string)
- `name` (string)
- `description` (string)
- `price` (number)
- `originalPrice` (optional number)
- `image` (URL string)
- `category` (string)
- `rating` (number)
- `reviewCount` (number)
- `stock` (number)
- `bestseller` (optional boolean)

For category-specific browsing and filters, the API should additionally return:

- `categorySlug` (string, e.g. `home-kitchen`)
- `subcategoryId` (string)
- `brand` (string)
- `unit` (optional string)
- `searchKeywords` (optional string)
- `freeDeliveryMin` (optional number)

The current API URL remains configurable through `VITE_API_BASE_URL`; mock mode can be disabled with `VITE_USE_MOCK_PRODUCTS=false` once the backend endpoint returns the agreed shape. The backend team should confirm the endpoint and response contract before switching the flag.

## Important handoff notes

- Do not merge the teammate's `HashRouter`, CartContext, or FreshCart app shell. Shopora owns routing and cart state.
- Wishlist currently persists in browser localStorage under `shopora-wishlist`; authentication/account-based wishlist sync is not implemented.
- Checkout remains the existing frontend checkout flow. No payment gateway or order-creation API is connected by this integration.
