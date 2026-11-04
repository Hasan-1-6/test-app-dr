import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Heart, SlidersHorizontal, X } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import FallbackImage from "./FallbackImage";
import ProductCart from "./ProductCart";
import { useProducts } from "../hooks/useProducts";
import { useWishlist } from "../hooks/useWishlist";
import { getShoporaCategory } from "./category-data/catalog";
import type { Product } from "../types/product";

interface Props {
  cartCount: number;
  onAddToCart: (product: Product) => void;
}

const formatPrice = (value: number) => `₹${value.toLocaleString("en-IN")}`;

export default function CategoryDetailPage({ cartCount, onAddToCart }: Props) {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = getShoporaCategory(slug);
  const { products, loading, error, retry } = useProducts();
  const { wishlistIds } = useWishlist();
  const [subcategory, setSubcategory] = useState(searchParams.get("sub") ?? "all");
  const [brands, setBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(category?.priceMax ?? 100000);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState("featured");
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    setSubcategory(searchParams.get("sub") ?? "all");
  }, [searchParams]);

  useEffect(() => {
    setMinPrice(0);
    setMaxPrice(category?.priceMax ?? 100000);
    setBrands([]);
    setMinRating(0);
    setWishlistOnly(false);
    setSelectedProductId("");
    setSort("featured");
  }, [slug, category?.priceMax]);

  const categoryProducts = useMemo(
    () => products.filter((product) => product.categorySlug === slug),
    [products, slug],
  );

  const visibleProducts = useMemo(() => {
    const filtered = categoryProducts.filter((product) => {
      return (
        (subcategory === "all" || product.subcategoryId === subcategory) &&
        (brands.length === 0 || brands.includes(product.brand ?? "")) &&
        product.price >= minPrice &&
        product.price <= maxPrice &&
        product.rating >= minRating &&
        (!wishlistOnly || wishlistIds.includes(product.id)) &&
        (!selectedProductId || product.id === selectedProductId)
      );
    });

    switch (sort) {
      case "price-asc": return filtered.sort((a, b) => a.price - b.price);
      case "price-desc": return filtered.sort((a, b) => b.price - a.price);
      case "rating": return filtered.sort((a, b) => b.rating - a.rating);
      case "discount": return filtered.sort((a, b) => {
        const aDiscount = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const bDiscount = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return bDiscount - aDiscount;
      });
      default: return filtered.sort((a, b) => Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)));
    }
  }, [categoryProducts, subcategory, brands, minPrice, maxPrice, minRating, wishlistOnly, wishlistIds, selectedProductId, sort]);

  function toggleBrand(brand: string) {
    setBrands((current) => current.includes(brand) ? current.filter((item) => item !== brand) : [...current, brand]);
  }

  function resetFilters() {
    setSubcategory("all");
    setBrands([]);
    setMinPrice(0);
    setMaxPrice(category?.priceMax ?? 100000);
    setMinRating(0);
    setWishlistOnly(false);
    setSelectedProductId("");
    setSort("featured");
    setSearchParams({}, { replace: true });
  }

  function selectSubcategory(id: string) {
    const next = id === subcategory ? "all" : id;
    setSubcategory(next);
    const params = new URLSearchParams(searchParams);
    if (next === "all") params.delete("sub");
    else params.set("sub", next);
    setSearchParams(params, { replace: true });
    document.getElementById("category-products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
        <Header cartCount={cartCount} />
        <main className="mx-auto max-w-7xl px-4 py-24 text-center">
          <h1 className="text-3xl font-semibold">Category not found</h1>
          <p className="mt-3 text-sm text-slate-500">This collection may have moved.</p>
          <Link to="/categories" className="mt-6 inline-flex rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Browse categories</Link>
        </main>
        <Footer />
      </div>
    );
  }

  const selectedSubcategory = category.subcategories.find((item) => item.id === subcategory);
  const discount = Math.max(0, ...categoryProducts.map((product) => product.originalPrice && product.originalPrice > product.price ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0));

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
      <Header cartCount={cartCount} />
      <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10">
        <nav className="mb-5 text-xs text-slate-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-indigo-700">Home</Link><span className="mx-2">/</span><Link to="/categories" className="hover:text-indigo-700">Categories</Link><span className="mx-2">/</span><span className="font-medium text-[#20211F]">{category.name}</span>
        </nav>

        <section className="relative isolate overflow-hidden rounded-3xl bg-[#E9E5DC] px-6 py-9 sm:px-10 sm:py-12">
          <FallbackImage src={category.image} alt={`${category.name} collection`} fallbackLabel={category.name} fallbackIcon={category.emoji} className="absolute inset-0 -z-20 h-full w-full opacity-35" imageClassName="h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#FAF9F6]/95 via-[#FAF9F6]/80 to-[#FAF9F6]/20" />
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">Shopora collection</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">{category.emoji} {category.name}</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600">{category.tagline}</p>
            {discount > 0 && <p className="mt-3 text-sm font-semibold text-indigo-700">Up to {discount}% off selected products</p>}
            <button type="button" onClick={() => document.getElementById("category-products")?.scrollIntoView({ behavior: "smooth" })} className="mt-6 rounded-full bg-[#20211F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">Shop this collection</button>
          </div>
        </section>

        <section className="py-8" aria-labelledby="subcategory-heading">
          <div className="mb-4 flex items-end justify-between gap-3">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-700">Explore the collection</p><h2 id="subcategory-heading" className="mt-2 text-xl font-semibold sm:text-2xl">Shop by subcategory</h2></div>
            {subcategory !== "all" && <button type="button" onClick={() => selectSubcategory(subcategory)} className="text-xs font-semibold text-indigo-700 hover:underline">Show all</button>}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {category.subcategories.map((item) => (
              <button key={item.id} type="button" onClick={() => selectSubcategory(item.id)} aria-pressed={subcategory === item.id} className={`group overflow-hidden rounded-2xl border bg-white text-left transition hover:-translate-y-0.5 hover:shadow-md ${subcategory === item.id ? "border-indigo-600 ring-2 ring-indigo-100" : "border-[#E8E5DE]"}`}>
                <div className="relative aspect-[5/3] overflow-hidden bg-[#F1F0EC]"><FallbackImage src={item.image} alt={item.name} fallbackLabel={item.name} fallbackIcon={item.emoji} className="h-full w-full transition duration-500 group-hover:scale-105" imageClassName="h-full w-full object-cover" /><span className="absolute left-2 top-2 flex size-8 items-center justify-center rounded-full bg-white/90 text-lg">{item.emoji}</span></div>
                <span className="block px-3 py-3 text-xs font-semibold sm:text-sm">{item.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="category-products" className="scroll-mt-28 border-t border-[#E8E5DE] pt-7">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-indigo-700">Curated for you</p><h2 className="mt-2 text-2xl font-semibold">{selectedSubcategory?.name ?? `${category.name} products`}</h2><p className="mt-1 text-sm text-slate-500">{categoryProducts.length} products in this collection</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <label className="flex items-center gap-2 rounded-full border border-[#D8D4CB] bg-white px-3 py-2.5 text-xs"><SlidersHorizontal size={14} className="text-slate-500"/><span className="text-slate-500">Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)} className="max-w-36 bg-transparent text-xs outline-none"><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Top rated</option><option value="discount">Biggest discount</option></select></label>
              <button type="button" onClick={() => setFiltersOpen((open) => !open)} className="inline-flex items-center gap-2 rounded-full border border-[#D8D4CB] bg-white px-4 py-2.5 text-xs font-semibold lg:hidden"><SlidersHorizontal size={14}/> Filters</button>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
            <aside className={`${filtersOpen ? "block" : "hidden"} rounded-2xl border border-[#E8E5DE] bg-white p-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-5rem)] lg:overflow-y-auto lg:block`} aria-label="Product filters">
              <div className="mb-5 flex items-center justify-between"><h3 className="font-semibold">Filters</h3><button type="button" onClick={resetFilters} className="text-xs font-semibold text-indigo-700 hover:underline">Clear all</button><button type="button" onClick={() => setFiltersOpen(false)} className="lg:hidden" aria-label="Close filters"><X size={17}/></button></div>
              <fieldset className="border-b border-[#EEECE7] pb-5"><legend className="text-sm font-semibold">Price range</legend><div className="mt-3 flex justify-between text-xs text-slate-500"><span>{formatPrice(minPrice)}</span><span>{formatPrice(maxPrice)}</span></div><label className="mt-3 block text-xs text-slate-500">Minimum price<input type="range" min="0" max={category.priceMax} step={category.priceStep} value={minPrice} onChange={(event) => setMinPrice(Math.min(Number(event.target.value), maxPrice))} className="mt-2 w-full accent-indigo-600"/></label><label className="mt-3 block text-xs text-slate-500">Maximum price<input type="range" min="0" max={category.priceMax} step={category.priceStep} value={maxPrice} onChange={(event) => setMaxPrice(Math.max(Number(event.target.value), minPrice))} className="mt-2 w-full accent-indigo-600"/></label></fieldset>
              <fieldset className="border-b border-[#EEECE7] py-5"><legend className="text-sm font-semibold">Brand</legend><div className="mt-3 space-y-2">{category.brands.map((brand) => <label key={brand} className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" checked={brands.includes(brand)} onChange={() => toggleBrand(brand)} className="size-4 accent-indigo-600"/>{brand}</label>)}</div></fieldset>
              <fieldset className="border-b border-[#EEECE7] py-5"><legend className="text-sm font-semibold">Specific product</legend><select value={selectedProductId} onChange={(event) => setSelectedProductId(event.target.value)} className="mt-3 w-full rounded-lg border border-[#D8D4CB] bg-white px-3 py-2 text-xs outline-none focus:border-indigo-600"><option value="">All products</option>{categoryProducts.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select></fieldset>
              <fieldset className="border-b border-[#EEECE7] py-5"><legend className="text-sm font-semibold">Customer rating</legend><div className="mt-3 space-y-2">{[0,3,4].map((rating) => <label key={rating} className="flex items-center gap-2 text-sm text-slate-600"><input type="radio" name="category-rating" checked={minRating === rating} onChange={() => setMinRating(rating)} className="size-4 accent-indigo-600"/>{rating === 0 ? "Any rating" : `${rating}★ & up`}</label>)}</div></fieldset>
              <label className="flex items-center gap-2 py-5 text-sm text-slate-600"><input type="checkbox" checked={wishlistOnly} onChange={(event) => setWishlistOnly(event.target.checked)} className="size-4 accent-indigo-600"/><Heart size={15} className="text-rose-500"/> Wishlist only</label>
              <p className="text-xs text-slate-400">{visibleProducts.length} matching products</p>
            </aside>

            <div>
              <div className="mb-4 flex items-center justify-between"><p className="text-sm text-slate-500" aria-live="polite">Showing <strong className="text-[#20211F]">{visibleProducts.length}</strong> of {categoryProducts.length} products</p>{(brands.length > 0 || minRating > 0 || wishlistOnly || selectedProductId || subcategory !== "all" || minPrice > 0 || maxPrice < category.priceMax) && <button type="button" onClick={resetFilters} className="text-xs font-semibold text-indigo-700 hover:underline">Reset filters</button>}</div>
              {loading ? <p className="py-16 text-center text-sm text-slate-500">Loading category products...</p> : error ? <div className="py-16 text-center"><p className="text-sm text-red-700">{error}</p><button type="button" onClick={retry} className="mt-4 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Try again</button></div> : visibleProducts.length === 0 ? <div className="rounded-2xl border border-dashed border-[#D8D4CB] py-16 text-center"><p className="font-semibold">No products match these filters</p><p className="mt-2 text-sm text-slate-500">Try changing your filters.</p><button type="button" onClick={resetFilters} className="mt-4 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">Clear filters</button></div> : <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">{visibleProducts.map((product) => <ProductCart key={product.id} product={product} onAddToCart={onAddToCart}/>)}</div>}
            </div>
          </div>
        </section>

        <div className="mt-10"><Link to="/categories" className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900"><ArrowLeft size={16}/> All categories</Link></div>
      </main>
      <Footer />
    </div>
  );
}
