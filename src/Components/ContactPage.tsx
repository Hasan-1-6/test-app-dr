import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

interface ContactPageProps {
  cartCount: number;
}

export default function ContactPage({ cartCount }: ContactPageProps) {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#20211F]">
      <Header cartCount={cartCount} />

      <main className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
            Customer care
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
            Need help with a product or an order? Get in touch with the Shopora
            support team. We are here to help with your shopping experience.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <section className="rounded-2xl border border-[#E8E5DE] bg-white p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
              <Mail size={20} />
            </span>
            <h2 className="mt-5 text-lg font-semibold">Email support</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              For questions about orders, products, shipping, or returns.
            </p>
            <p className="mt-5 text-sm font-semibold text-slate-700">
              Support contact will be available soon.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E8E5DE] bg-white p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-full bg-indigo-50 text-indigo-700">
              <MessageCircle size={20} />
            </span>
            <h2 className="mt-5 text-lg font-semibold">Order assistance</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Keep your order details ready when contacting support so the team
              can assist you more efficiently.
            </p>
            <Link
              to="/cart"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
            >
              View your cart
            </Link>
          </section>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#E8E5DE] bg-[#F1EFE9] p-5 text-sm text-slate-600">
          <MapPin size={18} className="mt-0.5 shrink-0 text-indigo-700" />
          <p>Shopora · Online store · India</p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
