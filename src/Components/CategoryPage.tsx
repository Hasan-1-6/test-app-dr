import { ArrowRight, ArrowUpRight, Boxes } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import FallbackImage from "./FallbackImage";
import { shoporaCategories } from "./category-data/catalog";

interface CategoryPageProps {
  cartCount: number;
}

export default function CategoryPage({ cartCount }: CategoryPageProps) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
      <Header cartCount={cartCount} />
      <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">Browse by interest</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Explore Categories</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Find the right collection, explore its subcategories, and discover products selected for everyday life.</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {shoporaCategories.map((category, index) => (
            <Link
              key={category.slug}
              to={`/categories/${category.slug}`}
              className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-2xl bg-[#E9E5DC] p-4 text-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:min-h-80 sm:rounded-3xl sm:p-6"
            >
              <FallbackImage src={category.image} alt={`${category.name} collection`} fallbackLabel={category.name} fallbackIcon={category.emoji} className="absolute inset-0 -z-20 h-full w-full transition duration-700 group-hover:scale-105" imageClassName="h-full w-full object-cover" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/5" />
              <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-xl text-[#20211F] sm:left-5 sm:top-5">{category.emoji}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">Collection 0{index + 1}</span>
              <h2 className="mt-2 text-lg font-semibold leading-tight sm:text-2xl">{category.name}</h2>
              <p className="mt-2 line-clamp-2 text-xs leading-5 text-white/80 sm:text-sm">{category.tagline}</p>
              <div className="mt-4 flex items-center justify-between border-t border-white/25 pt-3 text-xs font-semibold sm:text-sm">
                <span>{category.productCount} products</span>
                <span className="flex items-center gap-1">Explore <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 rounded-3xl border border-[#E8E5DE] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700"><Boxes size={21} /></span>
            <div>
              <h2 className="font-semibold">Looking for something specific?</h2>
              <p className="mt-1 text-sm text-slate-500">Browse the complete Shopora product collection.</p>
            </div>
          </div>
          <Link to="/products" className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900">View all products <ArrowRight size={16} /></Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
