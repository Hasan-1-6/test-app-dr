
import {
  ArrowUpRight,
  House,
  Smartphone,
  Shirt,
  Watch,
  LayoutGrid,
} from "lucide-react";

interface CategorySectionProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  {
    name: "Electronics",
    subtitle: "Smart everyday tech",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=700&q=80",
    icon: Smartphone,
  },
  {
    name: "Fashion",
    subtitle: "Personal style",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80",
    icon: Shirt,
  },
  {
    name: "Home",
    subtitle: "Make it your space",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80",
    icon: House,
  },
  {
    name: "Accessories",
    subtitle: "The finishing touch",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    icon: Watch,
  },
];

export default function CategorySection({
  selectedCategory,
  onCategoryChange,
}: CategorySectionProps) {
  return (
    <section
      id="categories"
      className="mx-auto max-w-[1440px] scroll-mt-28 px-4 py-8 sm:px-6 lg:px-10 lg:py-10"
    >
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-indigo-700">
            Browse by interest
          </p>
          <h2 className="mt-3 text-3xl font-medium tracking-tight text-[#20211F] sm:text-4xl">
            A world of good finds.
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onCategoryChange("All")}
          className={`inline-flex items-center gap-2 self-start text-sm font-semibold transition hover:text-indigo-700 sm:self-auto ${
            selectedCategory === "All" ? "text-indigo-700" : "text-slate-600"
          }`}
        >
          <LayoutGrid size={16} />
          View everything
          <ArrowUpRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {categories.map(({ name, subtitle, image, icon: Icon }, index) => {
          const active = selectedCategory === name;

          return (
            <button
              key={name}
              type="button"
              onClick={() => onCategoryChange(active ? "All" : name)}
              aria-pressed={active}
              className={`group relative isolate aspect-[4/5] overflow-hidden rounded-2xl bg-[#EDEAE3] text-left sm:rounded-3xl ${
                active ? "ring-2 ring-indigo-600 ring-offset-2" : ""
              }`}
            >
              <img
                src={image}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-black/5" />

              <span className="absolute left-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-slate-900 backdrop-blur sm:left-5 sm:top-5">
                <Icon size={17} />
              </span>

              {active && (
                <span className="absolute right-4 top-4 rounded-full bg-indigo-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  Selected
                </span>
              )}

              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
                <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-white/75">
                  Collection 0{index + 1}
                </p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
                  {name}
                </h3>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-xs text-white/80 sm:text-sm">{subtitle}</p>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
