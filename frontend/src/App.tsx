
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./Components/HomePage";
import ProductListingPage from "./Components/ProductListingPage";
import ProductDetailsPage from "./Components/ProductDetailsPage";
import CartPage from "./Components/CartPage";
import type { Product } from "./types/product";
import CheckoutPage from "./Components/CheckoutPage";
import CategoryPage from "./Components/CategoryPage";
import CategoryDetailPage from "./Components/CategoryDetailPage";
import ContactPage from "./Components/ContactPage";
import { WishlistProvider } from "./hooks/useWishlist";
import OrderTrackingPage from "./Components/OrderTrackingPage";

export interface CartItem {
  product: Product;
  quantity: number;
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
  try {
    const savedCart = localStorage.getItem("shopora-cart");
    return savedCart ? JSON.parse(savedCart) as CartItem[] : [];
  } catch {
    return [];
  }
});
useEffect(() => {
  try {
    localStorage.setItem("shopora-cart", JSON.stringify(cart));
  } catch {
    // Cart remains usable for the current session if browser storage is unavailable.
  }
}, [cart]);

  function handleAddToCart(product: Product, quantity = 1) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...currentCart, { product, quantity }];
    });
  }

  function handleUpdateQuantity(productId: string, quantity: number) {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
  }

  function handleRemove(productId: string) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId),
    );
  }

  function handleOrderPlaced() {
    setCart([]);
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <BrowserRouter>
      <WishlistProvider>
      <Routes>
        <Route
        path="/track-order"
          element={<OrderTrackingPage cartCount={cartCount} />}
        />
        <Route
          path="/"
          element={
            <HomePage
              onAddToCart={handleAddToCart}
              cartCount={cartCount}
            />
          }
        />

        <Route
          path="/categories"
          element={<CategoryPage cartCount={cartCount} />}
        />

        <Route
          path="/categories/:slug"
          element={
            <CategoryDetailPage
              onAddToCart={handleAddToCart}
              cartCount={cartCount}
            />
          }
        />

        <Route
          path="/contact"
          element={<ContactPage cartCount={cartCount} />}
        />

        <Route
          path="/products"
          element={
            <ProductListingPage
              onAddToCart={handleAddToCart}
              cartCount={cartCount}
            />
          }
        />

        <Route
          path="/products/:id"
          element={
            <ProductDetailsPage
              onAddToCart={handleAddToCart}
              cartCount={cartCount}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              cartCount={cartCount}
              onUpdateQuantity={handleUpdateQuantity}
              onRemove={handleRemove}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cart={cart}
              cartCount={cartCount}
              onOrderPlaced={handleOrderPlaced}
            />
          }
        />
        <Route
          path="*"
          element={
            <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
              <main className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">404 · Page not found</p>
                <h1 className="mt-3 text-3xl font-semibold">This page isn't here.</h1>
                <p className="mt-3 text-sm text-slate-500">The link may be incorrect or the page may have moved.</p>
                <a href="/" className="mt-6 rounded-full bg-[#20211F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">Back to Shopora</a>
              </main>
            </div>
          }
        />
      </Routes>
      </WishlistProvider>
    </BrowserRouter>
  );
}
