import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, ShoppingBag } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import FallbackImage from "./FallbackImage";
import type { CartItem } from "../App";
import { createOrder } from "../services/orderApi";
import { getProducts } from "../services/productApi";

interface CheckoutPageProps {
  cart: CartItem[];
  cartCount: number;
  onOrderPlaced: () => void;
}

export default function CheckoutPage({
  cart,
  cartCount,
  onOrderPlaced,
}: CheckoutPageProps) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [stockByProductId, setStockByProductId] = useState<Map<string, number>>(
    () => new Map(),
  );
  const [stockStatus, setStockStatus] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [stockError, setStockError] = useState("");
  const [stockRefreshVersion, setStockRefreshVersion] = useState(0);
  const [placedOrder, setPlacedOrder] =
    useState<Awaited<ReturnType<typeof createOrder>> | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function refreshStock() {
      setStockStatus("loading");
      setStockError("");

      try {
        const products = await getProducts(controller.signal);
        setStockByProductId(
          new Map(products.map((product) => [product.id, product.stock])),
        );
        setStockStatus("ready");
      } catch (error) {
        if (!controller.signal.aborted) {
          setStockError(
            error instanceof Error
              ? error.message
              : "Could not check current stock.",
          );
          setStockStatus("error");
        }
      }
    }

    void refreshStock();
    return () => controller.abort();
  }, [stockRefreshVersion]);

  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

  const unavailableItems =
    stockStatus === "ready"
      ? cart.filter(({ product, quantity }) => {
          const stock = stockByProductId.get(product.id);
          return (
            stock === undefined ||
            !Number.isSafeInteger(stock) ||
            stock < 0 ||
            quantity > stock
          );
        })
      : [];

  const FREE_DELIVERY_MIN = 500;
  const shipping = subtotal >= FREE_DELIVERY_MIN || subtotal === 0 ? 0 : 79;
  const total = subtotal + shipping;

  function updateField(field: string, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    setSubmitError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newErrors: Record<string, string> = {};

    if (!form.fullName.trim()) newErrors.fullName = "Enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      newErrors.email = "Enter a valid email address.";
    if (!/^\d{10}$/.test(form.phone))
      newErrors.phone = "Enter a 10-digit mobile number.";
    if (!form.address.trim()) newErrors.address = "Enter your street address.";
    if (!form.city.trim()) newErrors.city = "Enter your city.";
    if (!form.state.trim()) newErrors.state = "Enter your state.";
    if (!/^\d{6}$/.test(form.pincode))
      newErrors.pincode = "Enter a valid 6-digit PIN code.";

    setErrors(newErrors);

    if (cart.length === 0) {
      navigate("/cart");
      return;
    }

    if (stockStatus !== "ready" || unavailableItems.length > 0) return;

    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError("");

    try {
      let latestStock: Map<string, number>;
      try {
        const products = await getProducts();
        latestStock = new Map(
          products.map((product) => [product.id, product.stock]),
        );
      } catch (error) {
        setStockError(
          error instanceof Error
            ? error.message
            : "Could not check current stock.",
        );
        setStockStatus("error");
        return;
      }

      setStockByProductId(latestStock);
      setStockStatus("ready");

      const currentUnavailableItems = cart.filter(({ product, quantity }) => {
        const stock = latestStock.get(product.id);
        return (
          stock === undefined ||
          !Number.isSafeInteger(stock) ||
          stock < 0 ||
          quantity > stock
        );
      });

      if (currentUnavailableItems.length > 0) return;

      const result = await createOrder({
        ...form,
        items: cart.map(({ product, quantity }) => ({
          productId: product.id,
          quantity,
        })),
      });

      setPlacedOrder(result);
      onOrderPlaced();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Could not place the order.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  function field(
    name: keyof typeof form,
    label: string,
    placeholder: string,
    type = "text",
  ) {
    return (
      <div key={name}>
        <label htmlFor={name} className="text-sm font-medium text-slate-700">
          {label}
        </label>
        <input
          id={name}
          name={name}
          type={type}
          value={form[name]}
          onChange={(event) => updateField(name, event.target.value)}
          placeholder={placeholder}
          autoComplete="on"
          className={inputClass}
          aria-invalid={Boolean(errors[name])}
          required
        />
        {errors[name] && (
          <p className="mt-1 text-xs text-red-600">{errors[name]}</p>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header cartCount={cartCount} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/cart"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to cart
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Checkout
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Enter your delivery details to continue.
          </p>
        </div>

        {placedOrder ? (
          <section
            aria-live="polite"
            className="rounded-2xl border border-green-200 bg-white p-6 sm:p-8"
          >
            <h2 className="text-2xl font-bold text-green-800">
              Order placed successfully
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Your order is {placedOrder.order.status.toLowerCase()} and will be
              paid for by Cash on Delivery.
            </p>

            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-slate-500">Order ID</dt>
                <dd className="mt-1 font-semibold">{placedOrder.order.id}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Subtotal</dt>
                <dd className="mt-1 font-semibold">
                  ₹{placedOrder.order.subtotal.toFixed(2)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Shipping</dt>
                <dd className="mt-1 font-semibold">
                  ₹{placedOrder.order.shipping.toFixed(2)}
                </dd>
              </div>
              <div>
                <dt className="text-slate-500">Total</dt>
                <dd className="mt-1 font-semibold">
                  ₹{placedOrder.order.total.toFixed(2)}
                </dd>
              </div>
            </dl>

            <div className="mt-6 rounded-xl bg-amber-50 p-4">
              <h3 className="font-semibold text-amber-900">
                Save your private tracking token
              </h3>
              <p className="mt-1 text-sm text-amber-800">
                It is shown only once. Keep it private; you’ll need it to check
                your order status.
              </p>
              <code className="mt-3 block select-all break-all rounded-lg bg-white p-3 text-sm">
                {placedOrder.trackingToken}
              </code>
            </div>

            <Link
              to="/products"
              className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Continue shopping
            </Link>
          </section>
        ) : cart.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <ShoppingBag className="mx-auto mb-4 text-slate-400" size={44} />
            <h2 className="text-xl font-bold">Your cart is empty</h2>
            <p className="mt-2 text-slate-500">
              Add products before proceeding to checkout.
            </p>
            <Link
              to="/products"
              className="mt-6 inline-flex rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-8"
              noValidate
            >
              <section>
                <h2 className="text-lg font-bold">Contact information</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {field("fullName", "Full name", "Enter your full name")}
                  {field("email", "Email address", "you@example.com", "email")}
                  {field("phone", "Mobile number", "10-digit mobile number", "tel")}
                </div>
              </section>

              <section className="border-t border-slate-100 pt-6">
                <h2 className="text-lg font-bold">Shipping address</h2>
                <div className="mt-4 grid gap-4">
                  {field("address", "Street address", "House number, street, area")}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {field("city", "City", "Enter your city")}
                    {field("state", "State", "Enter your state")}
                    {field("pincode", "PIN code", "6-digit PIN code")}
                  </div>
                </div>
              </section>

              <section className="border-t border-slate-100 pt-6">
                <h2 className="text-lg font-bold">Payment method</h2>
                <div className="mt-4 rounded-xl border border-indigo-200 bg-indigo-50 p-4">
                  <p className="font-semibold">Cash on Delivery</p>
                  <p className="text-sm text-slate-600">
                    Pay when your order arrives.
                  </p>
                </div>
              </section>

              {submitError && (
                <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {submitError}
                </p>
              )}

              {stockStatus === "loading" && (
                <p role="status" className="text-sm text-slate-600">
                  Checking current stock...
                </p>
              )}

              {stockStatus === "error" && (
                <div
                  role="alert"
                  className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900"
                >
                  <p>
                    Could not verify current stock. Please retry before placing
                    your order. {stockError}
                  </p>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() =>
                      setStockRefreshVersion((version) => version + 1)
                    }
                    className="mt-2 font-semibold underline disabled:opacity-60"
                  >
                    Retry stock check
                  </button>
                </div>
              )}

              {unavailableItems.length > 0 && (
                <div
                  id="stock-availability-error"
                  role="alert"
                  className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
                >
                  <p className="font-semibold">
                    Some items are unavailable:
                  </p>
                  <ul className="mt-1 list-inside list-disc">
                    {unavailableItems.map(({ product, quantity }) => {
                      const currentStock = stockByProductId.get(product.id);
                      return (
                        <li key={product.id}>
                          {currentStock === undefined
                            ? `${product.name} is no longer available.`
                            : currentStock === 0
                              ? `${product.name} is out of stock.`
                              : Number.isSafeInteger(currentStock) &&
                                  currentStock > 0
                                ? `${product.name}: only ${currentStock} available, but ${quantity} in your cart.`
                                : `${product.name}: stock availability is unknown.`}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <button
                type="submit"
                disabled={
                  submitting ||
                  stockStatus !== "ready" ||
                  unavailableItems.length > 0
                }
                aria-describedby={
                  unavailableItems.length > 0
                    ? "stock-availability-error"
                    : undefined
                }
                className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Placing order..." : "Place COD order"}
              </button>

              <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <LockKeyhole size={14} />
                The server verifies prices and calculates the final total.
              </p>
            </form>

            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-bold">Order summary</h2>

              <div className="mt-5 space-y-4">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <FallbackImage
                      src={item.product.image}
                      alt={item.product.name}
                      fallbackLabel=""
                      fallbackIcon="🛍️"
                      className="h-16 w-16 shrink-0 rounded-xl"
                      imageClassName="h-16 w-16 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold">
                        {item.product.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="whitespace-nowrap text-sm font-semibold">
                      ₹{(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Shipping</span>
                  <span>{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between border-t border-slate-100 pt-4 text-base font-bold">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <p className="text-xs text-slate-500">
                  Final prices and totals are calculated by the server.
                </p>
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}