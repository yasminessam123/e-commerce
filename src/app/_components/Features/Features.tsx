import { FaTruck, FaShieldAlt, FaHeadset } from "react-icons/fa";
import { FiRotateCcw } from "react-icons/fi";

const features = [
  {
    icon: FaTruck,
    title: "Free Shipping",
    text: "On orders over 500 EGP",
    iconColor: "text-blue-500",
    iconBg: "bg-blue-50",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Payment",
    text: "100% secure transactions",
    iconColor: "text-green-500",
    iconBg: "bg-green-50",
  },
  {
    icon: FiRotateCcw,
    title: "Easy Returns",
    text: "14-day return policy",
    iconColor: "text-orange-500",
    iconBg: "bg-orange-50",
  },
  {
    icon: FaHeadset,
    title: "24/7 Support",
    text: "Dedicated support team",
    iconColor: "text-purple-500",
    iconBg: "bg-purple-50",
  },
];

export default function Features() {
  return (
    <section className="bg-gray-50 py-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text, iconColor, iconBg }) => (
          <div
            key={title}
            className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${iconBg} ${iconColor}`}
            >
              <Icon className="h-4 w-4" />
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-900">{title}</p>
              <p className="mt-0.5 text-xs text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}