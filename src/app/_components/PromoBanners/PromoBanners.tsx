import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const banners = [
  {
    badge: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    buttonText: "Shop Now",
    href: "/shop",
    gradient: "from-emerald-500 to-emerald-700",
    buttonColor: "text-emerald-600",
  },
  {
    badge: "✨ New Arrivals",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    buttonText: "Explore Now",
    href: "/shop",
    gradient: "from-orange-500 to-rose-500",
    buttonColor: "text-orange-500",
  },
];

export default function PromoBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 w-full">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-2 ">
        {banners.map((b) => (
          <div
            key={b.title}
            className={`relative overflow-hidden rounded-2xl bg-linear-to-br ${b.gradient} p-8 text-white`}
          >
            {/* Decorative circles */}
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
            <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/10" />

            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-medium">
                {b.badge}
              </span>

              <h3 className="mt-3 text-3xl font-bold">{b.title}</h3>
              <p className="mt-2 text-sm text-white/90">{b.text}</p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-bold">{b.discount}</span>
                <span className="text-xs text-white/90">
                  Use code: <span className="font-bold">{b.code}</span>
                </span>
              </div>

              <Link
                href={b.href}
                className={`mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold ${b.buttonColor} transition-transform hover:scale-105`}
              >
                {b.buttonText}
                <FiArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}