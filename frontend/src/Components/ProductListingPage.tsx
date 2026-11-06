
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";

import Header from "./Header";
import Footer from "./Footer";
import ProductCart from "./ProductCart";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../types/product";

interface ProductListingPageProps {
  onAddToCart: (product: Product) => void;
  cartCount?: number;
}

export default function ProductListingPage({
  onAddToCart,
  cartCount = 0,
}: ProductListingPageProps) {
  const { products, loading, error, retry } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category") ?? "All";
  const searchFromUrl = searchParams.get("search") ?? "";
  const bestsellerOnly = searchParams.get("filter") === "bestseller";
  const [search, setSearch] = useState(searchFromUrl);
  const [category, setCategory] = useState(categoryFromUrl);
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  useEffect(() => {
    setSearch(searchFromUrl);
  }, [searchFromUrl]);

  function handleCategoryChange(value: string) {
    setCategory(value);
    const nextParams = new URLSearchParams(searchParams);
    if (value === "All") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", value);
    }
    setSearchParams(nextParams, {
      replace: true,
      preventScrollReset: true,
    });
  }

  const categories = useMemo(
    () => ["All", ...new Set(products.map((product) => product.category))],
    [products],
  );

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.brand ?? "").toLowerCase().includes(query) ||
        (product.searchKeywords ?? "").toLowerCase().includes(query);

      const matchesCategory =
        category === "All" ||
        product.category.toLowerCase() === category.toLowerCase();
      const matchesBestseller = !bestsellerOnly || product.bestseller === true;

      return matchesSearch && matchesCategory && matchesBestseller;
    });

    switch (sortBy) {
      case "price-low":
        return result.sort((a, b) => a.price - b.price);
      case "price-high":
        return result.sort((a, b) => b.price - a.price);
      case "rating":
        return result.sort((a, b) => b.rating - a.rating);
      case "name":
        return result.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return result.sort(
          (a, b) =>
            Number(Boolean(b.bestseller)) -
            Number(Boolean(a.bestseller)),
        );
    }
  }, [products, search, category, bestsellerOnly, sortBy]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
      <Header cartCount={cartCount} />

      <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
        <div className="mb-8">
          <Link
            to="/"
            className="text-sm text-slate-500 hover:text-indigo-700"
          >
            Home
          </Link>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
            Shopora collection
          </p>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {bestsellerOnly && category === "All"
              ? "Bestsellers"
              : category === "All"
                ? "All Products"
                : category}
          </h1>

          <p className="mt-3 text-sm text-slate-500">
            {bestsellerOnly
              ? "Customer favourites, all in one place."
              : "Discover products for everyday living."}
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#E8E5DE] py-4">
          <label className="flex items-center gap-3 text-sm">
            <span className="text-slate-500">Category</span>
            <select
              value={category}
              onChange={(event) => handleCategoryChange(event.target.value)}
              className="max-w-48 border-b border-[#D8D4CB] bg-transparent py-2 pr-4 outline-none focus:border-indigo-600"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-3 text-sm">
            <SlidersHorizontal size={16} className="text-slate-500" />
            <span className="text-slate-500">Sort</span>
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="max-w-52 border-b border-[#D8D4CB] bg-transparent py-2 pr-4 outline-none focus:border-indigo-600"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
              <option value="name">Name: A–Z</option>
            </select>
          </label>
        </div>

        <p className="mb-4 text-sm text-slate-500">
          {filteredProducts.length} products found
          {bestsellerOnly && (
            <button
              type="button"
              onClick={() => {
                const nextParams = new URLSearchParams(searchParams);
                nextParams.delete("filter");
                setSearchParams(nextParams, {
                  replace: true,
                  preventScrollReset: true,
                });
              }}
              className="ml-3 font-semibold text-indigo-700 hover:text-indigo-900"
            >
              Clear bestseller filter
            </button>
          )}
        </p>

        {loading ? (
          <p className="py-16 text-center text-slate-500">
            Loading products...
          </p>
        ) : error ? (
          <div className="py-16 text-center">
            <p className="text-red-700">{error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-4 rounded-full bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
            >
              Try again
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold">No products found</h2>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("All");
                const nextParams = new URLSearchParams(searchParams);
                nextParams.delete("search");
                nextParams.delete("category");
                nextParams.delete("filter");
                setSearchParams(nextParams, {
                  replace: true,
                  preventScrollReset: true,
                });
                setSortBy("featured");
              }}
              className="mt-4 rounded-full border border-[#D8D4CB] px-5 py-3 hover:border-indigo-600"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCart
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
