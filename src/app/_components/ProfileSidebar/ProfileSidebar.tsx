"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMapPin, FiSettings, FiChevronRight } from "react-icons/fi";

const links = [
  { href: "/profile/addresses", label: "My Addresses", icon: FiMapPin },
  { href: "/profile/settings", label: "Settings", icon: FiSettings },
];

export default function ProfileSidebar() {
  const pathname = usePathname();

  return (
    <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
      <h2 className="border-b border-gray-100 px-5 py-4 font-bold text-gray-900">
        My Account
      </h2>

      <nav className="space-y-1 p-3">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;

          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-xl p-3 text-sm transition-colors ${
                active
                  ? "bg-green-50 text-green-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                  active ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"
                }`}
              >
                <Icon />
              </span>
              <span className="flex-1">{label}</span>
              <FiChevronRight className="text-gray-400" />
            </Link>
          );
        })}
      </nav>
    </div>
  );
}