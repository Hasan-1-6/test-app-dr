
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart, Star, Minus, Plus } from "lucide-react";

import Header from "./Header";
import Footer from "./Footer";
import FallbackImage from "./FallbackImage";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../types/product";

interface ProductDetailsPageProps {
  onAddToCart: (product: Product, quantity?: number) => void;
  cartCount?: number;
}

export default function ProductDetailsPage({
  onAddToCart,
  cartCount = 0,
}: ProductDetailsPageProps) {
  const { id } = useParams<{ id: string }>();
  const { products, loading, error, retry } = useProducts();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === id);

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  function handleAddToCart() {
    if (!product || product.stock <= 0) return;

    onAddToCart(product, Math.min(quantity, product.stock));
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
      <Header cartCount={cartCount} />

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 lg:px-10">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-indigo-700"
        >
          <ArrowLeft size={16} />
          Back to products
        </Link>

        {loading ? (
          <p className="py-24 text-center text-slate-500">
            Loading product details...
          </p>
        ) : error ? (
          <div className="py-24 text-center">
            <p className="text-red-700">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 rounded-full bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
            >
              Try again
            </button>
          </div>
        ) : !product ? (
          <div className="py-24 text-center">
            <h1 className="text-2xl font-semibold">Product not found</h1>
            <p className="mt-3 text-sm text-slate-500">
              This product may have been removed from the collection.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-14">
            <div className="relative overflow-hidden rounded-3xl bg-[#F1F0EC]">
              <FallbackImage
                src={product.image}
                alt={product.name}
                fallbackLabel="Product image coming soon"
                fallbackIcon="🛍️"
                className="aspect-square h-full w-full"
                imageClassName="aspect-square h-full w-full object-cover"
              />
              {product.bestseller && (
                <span className="absolute left-4 top-4 rounded-full bg-indigo-600 px-4 py-2 text-xs font-semibold text-white">
                  Bestseller
                </span>
              )}
            </div>

            <div className="flex flex-col items-start justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
                {product.category}
              </p>

              <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center gap-2">
                <Star
                  size={17}
                  className="fill-amber-400 text-amber-400"
                />
                <span className="text-sm font-semibold">
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-sm text-slate-500">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="text-3xl font-bold">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice !== undefined &&
                  product.originalPrice > product.price && (
                    <>
                      <span className="text-base text-slate-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="text-sm font-semibold text-green-700">
                        {Math.round(
                          ((product.originalPrice - product.price) /
                            product.originalPrice) *
                            100,
                        )}% off
                      </span>
                    </>
                  )}
              </div>

              <p className="mt-6 text-sm leading-7 text-slate-600">
                {product.description}
              </p>

              <p
                className={`mt-5 text-sm font-semibold ${
                  product.stock > 0 ? "text-green-700" : "text-red-600"
                }`}
              >
                {product.stock > 0
                  ? `${product.stock} available in stock`
                  : "Currently out of stock"}
              </p>

              {product.stock > 0 && (
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-sm font-medium">Quantity</span>
                  <div className="flex items-center rounded-full border border-[#D8D4CB] bg-white">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      disabled={quantity <= 1}
                      onClick={() =>
                        setQuantity((current) => Math.max(1, current - 1))
                      }
                      className="rounded-l-full p-3 disabled:opacity-40"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="min-w-10 text-center text-sm font-semibold">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      disabled={quantity >= product.stock}
                      onClick={() =>
                        setQuantity((current) =>
                          Math.min(product.stock, current + 1),
                        )
                      }
                      className="rounded-r-full p-3 disabled:opacity-40"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              )}

              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={handleAddToCart}
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-indigo-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto sm:min-w-64"
              >
                <ShoppingCart size={18} />
                {product.stock <= 0 ? "Out of stock" : "Add to Cart"}
              </button>

              <p className="mt-4 text-xs text-slate-500">
                Product ID: {product.id}
              </p>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
