import { ShoppingBag, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", to: "/" },
      { label: "Categories", to: "/categories" },
      { label: "All products", to: "/products" },
    ],
  },
  {
    title: "Customer care",
    links: [
      { label: "Contact us", to: "/contact" },
      { label: "Shopping cart", to: "/cart" },
      { label: "Checkout", to: "/checkout" },
      { label: "Track order", to: "/track-order" },
    ],
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-[#E8E5DE] bg-[#20211F] text-white">
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-8 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10 lg:px-10 lg:py-9">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight">
            <ShoppingBag size={22} className="text-indigo-300" />
            Shopora<span className="text-indigo-300">.</span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
            Thoughtful finds for everyday life. Discover useful products,
            considered essentials, and little upgrades worth bringing home.
          </p>
        </div>

        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/60 transition-colors hover:text-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/90">
            Need a hand?
          </h2>
          <p className="mt-4 text-sm leading-6 text-white/60">
            Questions about an order or a product? Our support team is here to help.
          </p>
          <Link
            to="/contact"
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition-colors hover:text-white"
          >
            <Mail size={16} />
            Contact support
            <ArrowUpRight size={14} />
          </Link>
          <p className="mt-3 flex items-center gap-2 text-xs text-white/45">
            <MapPin size={14} />
            Online store · India
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-360 flex-col gap-1 px-4 py-4 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p>© {currentYear} Shopora. All rights reserved.</p>
          <p>Secure shopping · Thoughtful choices</p>
        </div>
      </div>
    </footer>
  );
}
