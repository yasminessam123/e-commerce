import {
  FiMail,
  FiArrowRight,
  FiTruck,
  FiTag,
  FiSmartphone,
} from "react-icons/fi";
import { FaLeaf, FaApple, FaGooglePlay, FaStar } from "react-icons/fa";

const perks = [
  { icon: FaLeaf, label: "Fresh Picks Weekly" },
  { icon: FiTruck, label: "Free Delivery Codes" },
  { icon: FiTag, label: "Members-Only Deals" },
];

const stores = [
  { icon: FaApple, small: "Download on", name: "App Store", href: "#" },
  { icon: FaGooglePlay, small: "Get it on", name: "Google Play", href: "#" },
];

export default function Newsletter() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10">
      <div className="relative overflow-hidden rounded-3xl border border-green-100 bg-linear-to-br from-gray-50 via-white to-rose-50 p-6 shadow-lg shadow-green-100/60 sm:p-10">
        {/* Soft background glows */}
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-green-100 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-green-100 blur-3xl" />

        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-0">
          {/* Left: newsletter */}
          <div className="lg:border-r lg:border-gray-200 lg:pr-10">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-500 text-white shadow-md shadow-green-200">
                <FiMail className="h-6 w-6" />
              </div>
              <div className="leading-tight">
                <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
                  Newsletter
                </p>
                <p className="text-xs text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            <h2 className="mt-6 text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
              Get the Freshest Updates{" "}
              <span className="text-green-600">Delivered Free</span>
            </h2>

            <p className="mt-3 text-sm text-gray-500 sm:text-base">
              Weekly recipes, seasonal offers &amp; exclusive member perks.
            </p>

            {/* Perks */}
            <div className="mt-6 flex flex-wrap gap-3">
              {perks.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-green-100 bg-white px-4 py-2 shadow-sm"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Icon className="h-3 w-3" />
                  </span>
                  <span className="text-xs font-medium text-gray-700">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Form */}
            <form className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="you@example.com"
                className="h-12 w-full flex-1 rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-700 shadow-sm outline-none placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
              <button
                type="submit"
                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white shadow-md shadow-green-200 transition-colors hover:bg-green-700"
              >
                Subscribe
                <FiArrowRight className="h-4 w-4" />
              </button>
            </form>

            <p className="mt-3 text-xs text-gray-400">
              ✨ Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          {/* Right: mobile app card */}
          <div className="lg:pl-10">
            <div className="relative h-full overflow-hidden rounded-2xl bg-slate-900 p-6 text-white">
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-green-500/20 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-green-500/10 blur-2xl" />

              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-[11px] font-medium uppercase text-green-400">
                  <FiSmartphone className="h-3 w-3" />
                  Mobile App
                </span>

                <h3 className="mt-4 text-xl font-bold">Shop Faster on Our App</h3>
                <p className="mt-3 text-xs text-slate-400">
                  Get app-exclusive deals &amp; 15% off your first order.
                </p>

                <div className="mt-5 space-y-3">
                  {stores.map(({ icon: Icon, small, name, href }) => (
                    <a
                      key={name}
                      href={href}
                      className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 transition-colors hover:bg-slate-700"
                    >
                      <Icon className="h-5 w-5" />
                      <span className="leading-tight">
                        <span className="block text-[10px] uppercase text-slate-400">
                          {small}
                        </span>
                        <span className="block text-sm font-semibold">
                          {name}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <div className="flex gap-0.5 text-yellow-400">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <FaStar key={n} className="h-3 w-3" />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">
                    4.9 · 100K+ downloads
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}