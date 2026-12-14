import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import {
  getTrackedOrder,
  type TrackedOrderResponse,
} from "../services/orderApi";

interface OrderTrackingPageProps {
  cartCount: number;
}

export default function OrderTrackingPage({
  cartCount,
}: OrderTrackingPageProps) {
  const [token, setToken] = useState("");
  const [order, setOrder] =
    useState<TrackedOrderResponse["order"] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setOrder(null);

    const trimmedToken = token.trim();
    if (!/^[a-f\d]{64}$/i.test(trimmedToken)) {
      setError("Enter the 64-character tracking token from your order confirmation.");
      return;
    }

    setLoading(true);
    try {
      const result = await getTrackedOrder(trimmedToken);
      setOrder(result.order);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Could not look up that order.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
      <Header cartCount={cartCount} />

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-10">
        <h1 className="text-3xl font-semibold">Track your order</h1>
        <p className="mt-2 text-sm text-slate-600">
          Enter the private tracking token shown after placing your order.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-6 rounded-2xl border border-[#E8E5DE] bg-white p-5 sm:p-7"
        >
          <label htmlFor="tracking-token" className="text-sm font-medium">
            Tracking token
          </label>
          <input
            id="tracking-token"
            type="text"
            value={token}
            onChange={(event) => {
              setToken(event.target.value);
              setOrder(null);
              setError("");
            }}
            autoComplete="off"
            spellCheck={false}
            maxLength={64}
            required
            className="mt-2 w-full rounded-xl border border-slate-300 px-3 py-3 font-mono text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />

          {error && (
            <p role="alert" className="mt-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Looking up order..." : "Find order"}
          </button>
        </form>

        {order && (
          <section
            aria-live="polite"
            className="mt-6 rounded-2xl border border-[#E8E5DE] bg-white p-5 sm:p-7"
          >
            <h2 className="text-xl font-semibold">Order details</h2>
            <p className="mt-3 text-sm">
              Order ID: <strong>{order.id}</strong>
            </p>
            <p className="mt-1 text-sm">
              Status: <strong>{order.status}</strong>
            </p>

            <ul className="mt-5 divide-y divide-slate-100">
              {order.items.map((item, index) => (
                <li
                  key={`${item.name}-${index}`}
                  className="flex justify-between gap-4 py-3 text-sm"
                >
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span className="whitespace-nowrap">
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>₹{order.subtotal.toLocaleString("en-IN")}</dd>
              </div>
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd>₹{order.shipping.toLocaleString("en-IN")}</dd>
              </div>
              <div className="flex justify-between font-semibold">
                <dt>Total</dt>
                <dd>₹{order.total.toLocaleString("en-IN")}</dd>
              </div>
            </dl>
          </section>
        )}

        <Link
          to="/"
          className="mt-6 inline-flex text-sm font-semibold text-indigo-700 hover:text-indigo-900"
        >
          Back to Shopora
        </Link>
      </main>

      <Footer />
    </div>
  );
}