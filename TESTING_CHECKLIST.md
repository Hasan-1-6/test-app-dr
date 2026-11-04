# Shopora final verification checklist

## Install and build
- [ ] `npm install` completes without errors.
- [ ] `npm run build` completes without TypeScript or Vite errors.
- [ ] `npm run dev` starts and shows the local URL.

## Navigation and responsive layout
- [ ] Home, Categories, Products, Contact, Cart, and Checkout links work.
- [ ] Each `/categories/:slug` route opens the correct collection.
- [ ] Directly refresh `/categories/electronics` and `/products/:id`.
- [ ] Unknown routes show the not-found state.
- [ ] Check header, navigation, filters, cards, and footer at mobile, tablet, and desktop widths.

## Categories and products
- [ ] All eight category collections are visible.
- [ ] Category subcategories can be selected and cleared.
- [ ] Search updates the displayed product set.
- [ ] Price range, brand, specific product, and rating filters work together.
- [ ] Wishlist-only filter works and wishlist survives refresh when browser storage is available.
- [ ] Sorting by featured, price, rating, and discount works.
- [ ] Empty results provide a clear reset action.
- [ ] Product cards open the correct product detail route.
- [ ] Missing or failed images show the Shopora fallback without broken-image icons.

## Cart and checkout
- [ ] Add a product from a card and product detail page.
- [ ] Adding a selected quantity adds the correct quantity.
- [ ] Cart count updates correctly.
- [ ] Cart quantity can be increased/decreased within stock limits.
- [ ] Removing a cart item works.
- [ ] Cart survives refresh when browser storage is available.
- [ ] Checkout required-field validation works.
- [ ] Payment method selection works.
- [ ] Do not treat checkout as payment/order processing until backend APIs are connected.

## Backend integration
- [ ] Confirm `GET /products` response matches `FINAL_HANDOVER_GUIDE.md`.
- [ ] Confirm categorySlug/subcategoryId values match the category catalog.
- [ ] Confirm image URLs are reachable over HTTPS.
- [ ] Set `VITE_USE_MOCK_PRODUCTS=false` only after backend verification.
