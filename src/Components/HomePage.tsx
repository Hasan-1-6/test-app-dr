import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "./Header";
import HeroBanner from "./HeroBanner";
import ProductCart from "./ProductCart";
import Footer from "./Footer";
import FallbackImage from "./FallbackImage";
import { useProducts } from "../hooks/useProducts";
import type { Product } from "../types/product";
import { shoporaCategories } from "./category-data/catalog";

interface HomePageProps {
  onAddToCart: (product: Product, quantity?: number) => void;
  cartCount?: number;
}

export default function HomePage({
  onAddToCart,
  cartCount = 0,
}: HomePageProps) {
  const { products, loading, error, retry } = useProducts();

  const featuredProducts = products
    .filter((product) => product.bestseller)
    .slice(0, 4);
  const homeProducts = featuredProducts.length > 0
    ? featuredProducts
    : products.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
      <Header cartCount={cartCount} />

      <main>
        <HeroBanner />

        <section
          aria-labelledby="shop-categories-heading"
          className="mx-auto max-w-[1440px] px-4 pb-10 pt-5 sm:px-6 lg:px-10 lg:pb-14"
        >
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-700">
                Find your kind of good
              </p>
              <h2
                id="shop-categories-heading"
                className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl"
              >
                Shop by category
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex shrink-0 items-center gap-1.5 pb-1 text-xs font-semibold text-indigo-700 transition hover:text-indigo-900 sm:text-sm"
            >
              All categories <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 xl:grid-cols-8">
            {shoporaCategories.map((category) => (
              <Link
                key={category.slug}
                to={`/categories/${category.slug}`}
                className="group min-w-0"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#E9E5DC] sm:rounded-3xl">
                  <FallbackImage
                    src={category.image}
                    alt=""
                    fallbackLabel={category.name}
                    fallbackIcon={category.emoji}
                    className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    imageClassName="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 text-sm font-semibold leading-tight text-white drop-shadow sm:bottom-4 sm:left-4">
                    {category.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-y border-[#E8E5DE] py-5">
            <p className="text-xs font-medium uppercase tracking-[0.15em] text-slate-600">
              Thoughtfully selected. Made for everyday.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
            >
              Discover the edit <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <section
          id="bestsellers"
          className="mx-auto max-w-[1440px] scroll-mt-28 px-4 py-10 sm:px-6 lg:px-10 lg:py-14"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8E5DE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-700">
                The current favourites
              </p>
              <h2 className="mt-3 text-3xl font-medium tracking-tight sm:text-4xl">
                Worth a closer look.
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                A few customer favourites from the Shopora collection.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-indigo-700 hover:text-indigo-900 sm:self-auto"
            >
              View all products <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 gap-5 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-4/3 rounded-2xl bg-[#EAE7E0]" />
                  <div className="mt-4 h-3 w-1/3 rounded bg-[#EAE7E0]" />
                  <div className="mt-3 h-5 w-3/4 rounded bg-[#EAE7E0]" />
                  <div className="mt-4 h-10 rounded-xl bg-[#EAE7E0]" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="py-16 text-center">
              <p className="text-sm text-red-700">{error}</p>
              <button
                type="button"
                onClick={retry}
                className="mt-4 rounded-full bg-[#22231F] px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Try again
              </button>
            </div>
          ) : homeProducts.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-slate-500">Products will appear here soon.</p>
              <Link to="/products" className="mt-4 inline-flex text-sm font-semibold text-indigo-700 hover:underline">
                Browse all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 justify-start gap-x-5 gap-y-8 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {homeProducts.map((product) => (
                <ProductCart
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </section>

        <section className="px-4 pb-10 sm:px-6 lg:px-10 lg:pb-14">
          <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-3xl bg-[#E9E5DC] sm:grid-cols-2">
            <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-14">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-indigo-700">
                A more considered collection
              </p>
              <h2 className="mt-4 max-w-md text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                Small discoveries. Everyday difference.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
                Find useful pieces, thoughtful gifts, and fresh inspiration across our collection.
              </p>
              <Link
                to="/categories"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 hover:text-indigo-700"
              >
                Find your category <ArrowRight size={16} />
              </Link>
            </div>
            <div className="relative aspect-[5/4] overflow-hidden sm:aspect-auto sm:min-h-80">
              <FallbackImage
                src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1200&q=85"
                alt="Warm, carefully styled modern living space"
                fallbackLabel="Everyday inspiration"
                fallbackIcon="🏡"
                className="absolute inset-0 h-full w-full"
                imageClassName="object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
