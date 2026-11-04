
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import FallbackImage from "./FallbackImage";

export default function HeroBanner() {
  return (
    <section id="home" className="px-4 pb-6 pt-4 sm:px-6 sm:pb-8 lg:px-10">
      <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[2rem] bg-[#F0EDE6] lg:min-h-[460px] lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col items-start justify-center px-6 py-9 sm:px-10 sm:py-12 lg:px-14 xl:px-16">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-600">
            <span className="h-px w-8 bg-indigo-600" />
            The everyday edit · No. 01
          </p>

          
<h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#20211F] sm:text-6xl xl:text-7xl">
  Good things.
  <span className="mt-1 block font-serif font-normal italic text-indigo-700">
    Well chosen.
  </span>
</h1>


          <p className="mt-6 max-w-md text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Thoughtful finds for the way you live. Explore the pieces,
            essentials, and little upgrades worth bringing home.
          </p>

          <a
            href="#bestsellers"
            className="group mt-8 inline-flex items-center gap-8 rounded-full bg-[#22231F] px-6 py-4 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Explore the collection
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-black/10 pt-5 text-xs tracking-wide text-slate-600">
            <span>Considered essentials</span>
            <span>Everyday design</span>
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden sm:min-h-[380px] lg:min-h-[460px]">
          <FallbackImage
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=85"
            alt="Curated contemporary retail collection"
            fallbackLabel="Discover the Shopora collection"
            fallbackIcon="🛍️"
            loading="eager"
            className="absolute inset-0 h-full w-full"
            imageClassName="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 sm:bottom-8 sm:left-8 sm:right-8">
            <div className="text-white">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80">
                A little inspiration
              </p>
              <p className="mt-2 text-xl font-medium sm:text-2xl">
                Make everyday yours.
              </p>
            </div>

            <Link
              to="/categories"
              aria-label="Explore shopping categories"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-slate-900 transition hover:bg-indigo-100"
            >
              <ArrowUpRight size={21} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
