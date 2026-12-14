import {
  Search,
  ShoppingCart,
  Menu,
  X,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useProducts } from "../hooks/useProducts";

interface HeaderProps {
  cartCount?: number;
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors hover:text-indigo-600 ${
    isActive ? "font-semibold text-indigo-700" : "text-slate-600"
  }`;

export default function Header({ cartCount = 0 }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const searchFromUrl = searchParams.get("search") ?? "";
  const { products } = useProducts();
  const normalizedQuery = query.trim().toLowerCase();
  const suggestions = normalizedQuery
    ? products
        .filter((product) =>
          `${product.name} ${product.brand ?? ""} ${product.category} ${product.searchKeywords ?? ""}`
            .toLowerCase()
            .includes(normalizedQuery),
        )
        .slice(0, 5)
    : [];
  const showSuggestions = normalizedQuery.length > 0;

  useEffect(() => {
    setQuery(searchFromUrl);
  }, [searchFromUrl]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextParams = new URLSearchParams(
      location.pathname === "/products" ? searchParams : undefined,
    );
    if (normalizedQuery) nextParams.set("search", query.trim());
    else nextParams.delete("search");
    navigate({
      pathname: "/products",
      search: nextParams.size ? `?${nextParams.toString()}` : "",
    });
    closeMenu();
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    if (location.pathname === "/products") {
      const nextParams = new URLSearchParams(searchParams);
      if (value.trim()) {
        nextParams.set("search", value);
      } else {
        nextParams.delete("search");
      }
      setSearchParams(nextParams, {
        replace: true,
        preventScrollReset: true,
      });
    }
  }

  function openProduct(productId: string) {
    navigate(`/products/${productId}`);
    closeMenu();
  }

  function showAllResults() {
    const nextParams = new URLSearchParams(
      location.pathname === "/products" ? searchParams : undefined,
    );
    nextParams.set("search", query.trim());
    navigate({
      pathname: "/products",
      search: `?${nextParams.toString()}`,
    });
    closeMenu();
  }

  const searchForm = () => (
    <div className="relative w-full">
      <form
        onSubmit={handleSearch}
        role="search"
        className="flex h-11 w-full items-center gap-2 rounded-full border border-[#E8E5DE] bg-[#FAF9F6] px-4 transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100"
      >
        <Search size={17} aria-hidden="true" className="shrink-0 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(event) => handleQueryChange(event.target.value)}
          placeholder="Search for products..."
          aria-label="Search products"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
          aria-controls="header-search-suggestions"
          autoComplete="off"
          className="search-input min-w-0 flex-1 border-0 bg-transparent text-sm outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          aria-label="Submit product search"
          className="flex size-8 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-white hover:text-indigo-700"
        >
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </form>

      {showSuggestions && (
        <div
          id="header-search-suggestions"
          role="listbox"
          aria-label="Product suggestions"
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-[#E8E5DE] bg-white p-2 shadow-xl"
        >
          {suggestions.length > 0 ? (
            suggestions.map((product) => (
              <button
                key={product.id}
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => openProduct(product.id)}
                className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-[#FAF9F6]"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-[#20211F]">
                    {product.name}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-slate-500">
                    {product.brand ? `${product.brand} · ` : ""}
                    {product.category}
                  </span>
                </span>
                <ChevronRight
                  size={16}
                  aria-hidden="true"
                  className="shrink-0 text-slate-400"
                />
              </button>
            ))
          ) : (
            <p className="px-3 py-3 text-sm text-slate-500">
              No matching products found.
            </p>
          )}
          <button
            type="button"
            onClick={showAllResults}
            className="mt-1 flex w-full items-center justify-between border-t border-[#EEECE7] px-3 py-3 text-left text-xs font-semibold text-indigo-700 hover:text-indigo-900"
          >
            View all results
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E5DE] bg-white/95 backdrop-blur">
      <div className="bg-[#20211F] px-4 py-2 text-center text-[11px] font-medium tracking-wide text-white">
        A little something extra: free shipping on orders over ₹500
      </div>

      <div className="mx-auto flex max-w-360 flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:flex-nowrap lg:px-10">
        <Link
          to="/"
          onClick={closeMenu}
          className="shrink-0 text-2xl font-extrabold tracking-[-0.06em] text-[#20211F]"
        >
          shopora<span className="text-indigo-600">.</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>Home</NavLink>
          <NavLink to="/categories" className={navLinkClass}>Categories</NavLink>
          <NavLink to="/products" className={navLinkClass}>Shop</NavLink>
          <Link
            to="/products?filter=bestseller"
            className="whitespace-nowrap text-sm text-slate-600 transition-colors hover:text-indigo-600"
          >
            Bestsellers
          </Link>
          <NavLink to="/track-order" className={navLinkClass}>Track order</NavLink>
          <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
        </nav>

        <div className="order-last w-full lg:order-0 lg:flex lg:min-w-0 lg:flex-1 lg:justify-center">
          <div className="w-full lg:max-w-md">{searchForm()}</div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <Link
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className="relative flex size-10 items-center justify-center rounded-full transition hover:bg-[#FAF9F6]"
            onClick={closeMenu}
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-10 items-center justify-center rounded-full transition hover:bg-[#FAF9F6] md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-[#E8E5DE] px-4 py-3 md:hidden" aria-label="Mobile navigation">
          {[
            { label: "Home", to: "/" },
            { label: "Categories", to: "/categories" },
            { label: "Shop", to: "/products" },
            { label: "Bestsellers", to: "/products?filter=bestseller" },
            { label: "Track order", to: "/track-order" },
            { label: "Contact", to: "/contact" },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={closeMenu}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-3 text-sm hover:bg-slate-50 ${
                  isActive ? "font-semibold text-indigo-700" : "text-slate-700"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}