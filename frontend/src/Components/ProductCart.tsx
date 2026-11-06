import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useWishlist } from "../hooks/useWishlist";
import type { Product } from "../types/product";
import FallbackImage from "./FallbackImage";

interface ProductCartProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCart({
  product,
  onAddToCart,
}: ProductCartProps) {
  const outOfStock = product.stock <= 0;
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const discount =
    product.originalPrice !== undefined &&
    product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) /
            product.originalPrice) *
            100,
        )
      : 0;

  const formatPrice = (price: number) =>
    `₹${price.toLocaleString("en-IN")}`;

  return (
    <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#E8E5DE] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#D6D0F5] hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F1F0EC]">
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-white/95 text-slate-600 shadow-sm transition hover:text-rose-600"
        >
          <Heart size={17} className={wishlisted ? "fill-rose-500 text-rose-500" : ""} />
        </button>
      <Link
    to={`/products/${product.id}`}
    aria-label={`View ${product.name} details`}
    className="block h-full w-full"
  >

        <FallbackImage
          src={product.image}
          alt={product.name}
          fallbackLabel="Product image coming soon"
          fallbackIcon={product.category.toLowerCase().includes("fashion") ? "👕" : product.category.toLowerCase().includes("beauty") ? "🧴" : product.category.toLowerCase().includes("electronics") ? "🎧" : product.category.toLowerCase().includes("grocery") ? "🛒" : "🛍️"}
          className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
          imageClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        </Link>

        {product.bestseller && (
          <span className="absolute left-3 top-3 rounded-full bg-[#4338CA] px-3 py-1 text-[11px] font-semibold text-white shadow-sm">
            Bestseller
          </span>
        )}

        {outOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/65">
            <span className="rounded-full border border-white bg-white/95 px-4 py-2 text-sm font-semibold text-[#20211F] shadow-sm">
              Out of stock
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6256C7]">
          {product.brand ? `${product.brand} · ${product.category}` : product.category}
        </p>

        <h3 className="mt-2 line-clamp-2 min-h-12 font-[var(--font-heading)] text-base font-semibold leading-6 text-[#20211F]">
            <Link
    to={`/products/${product.id}`}
    className="hover:text-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
  >
    {product.name}
  </Link>
        </h3>

        <p className="mt-1 line-clamp-2 min-h-10 text-[13px] leading-5 text-[#686B70]">
          {product.description}
        </p>

        {product.freeDeliveryMin !== undefined && product.price >= product.freeDeliveryMin && (
          <p className="mt-2 text-xs font-medium text-green-700">Free delivery</p>
        )}

        <div className="mt-3 flex items-center gap-1.5">
          <Star
            size={14}
            aria-hidden="true"
            className="shrink-0 fill-amber-400 text-amber-400"
          />
          <span className="text-sm font-semibold text-[#20211F]">
            {product.rating.toFixed(1)}
          </span>
          <span className="text-xs text-[#777A80]">
            ({product.reviewCount} reviews)
          </span>
        </div>

        <div className="mt-4 flex min-h-7 flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-lg font-bold tracking-tight text-[#20211F]">
            {formatPrice(product.price)}
          </span>

          {discount > 0 && product.originalPrice !== undefined && (
            <>
              <span className="text-xs text-[#85858A] line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="text-xs font-semibold text-[#15803D]">
                {discount}% off
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          disabled={outOfStock}
          onClick={() => onAddToCart(product)}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl bg-[#4338CA] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3730A3] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4338CA] disabled:cursor-not-allowed disabled:bg-[#D6DEE7] disabled:text-[#586575] disabled:active:scale-100"
        >
          <ShoppingCart size={16} aria-hidden="true" />
          {outOfStock ? "Unavailable" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}
