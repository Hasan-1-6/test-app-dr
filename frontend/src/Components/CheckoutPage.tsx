
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, LockKeyhole, ShoppingBag } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import FallbackImage from "./FallbackImage";
import type { CartItem } from "../App";

interface CheckoutPageProps {
  cart: CartItem[];
  cartCount: number;
}

export default function CheckoutPage({
  cart,
  cartCount,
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
  const [paymentMethod, setPaymentMethod] = useState<
    "cod" | "upi" | "card"
  >("cod");

  const subtotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const FREE_DELIVERY_MIN = 500;
  const shipping = subtotal >= FREE_DELIVERY_MIN || subtotal === 0 ? 0 : 79;
  const total = subtotal + shipping;

  function updateField(field: string, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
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

    if (Object.keys(newErrors).length > 0) return;

    alert(
      "Checkout details validated successfully! Payment and order placement will be integrated next."
    );
  }

  const inputClass =
    "mt-1 w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  function field(
    name: keyof typeof form,
    label: string,
    placeholder: string,
    type = "text"
  ) {
    return (
      <div key={name}>
        <label
          htmlFor={name}
          className="text-sm font-medium text-slate-700"
        >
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

        {cart.length === 0 ? (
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
                  {field("fullName", "Full name", "Enter your full name", "text")}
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
                <p className="mt-1 text-sm text-slate-500">
                  Choose how you would like to pay.
                </p>

                <div className="mt-4 space-y-3">
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-400">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="accent-indigo-600"
                    />
                    <div>
                      <p className="font-semibold">Cash on Delivery</p>
                      <p className="text-sm text-slate-500">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-400">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={paymentMethod === "upi"}
                      onChange={() => setPaymentMethod("upi")}
                      className="accent-indigo-600"
                    />
                    <div>
                      <p className="font-semibold">UPI</p>
                      <p className="text-sm text-slate-500">
                        Demo selection — no payment will be made.
                      </p>
                    </div>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-indigo-400">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === "card"}
                      onChange={() => setPaymentMethod("card")}
                      className="accent-indigo-600"
                    />
                    <div>
                      <p className="font-semibold">Credit / Debit Card</p>
                      <p className="text-sm text-slate-500">
                        Demo selection — no card details required.
                      </p>
                    </div>
                  </label>
                </div>
              </section>


              <button
                type="submit"
                className="w-full rounded-xl bg-indigo-600 px-5 py-3.5 font-bold text-white transition hover:bg-indigo-700"
              >
                Continue to payment
              </button>

              <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <LockKeyhole size={14} />
                Demo checkout — payment is not processed.
              </p>
            </form>

            <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-bold">Order summary</h2>

              <div className="mt-5 space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3"
                  >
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
              </div>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
