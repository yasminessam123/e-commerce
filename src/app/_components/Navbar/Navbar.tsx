"use client";
import Link from "next/link";
import {
  FiSearch,
  FiHeart,
  FiChevronDown,
  FiMenu,
  FiX,
  FiPackage,
  FiMapPin,
  FiSettings,
  FiLogOut,
  FiUser
} from "react-icons/fi";
import { FaRegIdCard, FaRegUserCircle } from "react-icons/fa";
import { ShoppingCart } from "lucide-react";
import { TbHeadsetFilled } from "react-icons/tb";
import { FaCartShopping } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import { useContext, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { CartContext } from "@/context/CartContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { WishlistContext } from "@/context/WishlistContext";

type NavCategory = { _id: string; name: string };
const featured = [
  "Electronics",
  "Women's Fashion",
  "Men's Fashion",
  "Beauty & Health",
];
export default function Navbar({ categories }: { categories: NavCategory[] }) {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { numberOfCartItems} = useContext(CartContext);
  const { data: session, status } = useSession();
  const { numberOfWishlistItems } = useContext(WishlistContext);
  const [catsOpen, setCatsOpen] = useState(false);

  function handleLogout() {
    signOut({ redirect: true, callbackUrl: "/login" });
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <ShoppingCart className="h-7 w-7 text-green-600" />
          <span className="text-2xl font-bold text-gray-900">FreshCart</span>
        </Link>

        {/* Search */}
        <div className="hidden md:flex h-10 flex-1 items-center rounded-full border border-gray-200 bg-gray-50 pl-4 pr-1">
          <input
            type="text"
            placeholder="Search for products, brands and more..."
            className="w-full bg-transparent text-sm text-gray-700 outline-none"
          />
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white">
            <FiSearch className="h-4 w-4" />
          </button>
        </div>

        {/* Links */}
        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            href="/"
            className={`text-sm font-medium text-gray-800 ${path === "/" ? "active" : ""}`}
          >
            Home
          </Link>
          <Link
            href="/products"
            className={`text-sm font-medium text-gray-800 ${path === "/products" ? "active" : ""}`}
          >
            Shop
          </Link>
          <div className="relative group">
            <button
              className={`flex cursor-pointer items-center gap-1 text-sm font-medium text-gray-800 group-hover:text-green-600 ${path === "/categories" ? "active" : ""}`}
            >
              Categories
              <FiChevronDown className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
            </button>
            <div className="absolute left-0 top-full pt-3 invisible opacity-0 translate-y-1 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0">
              <div className="w-64 rounded-2xl border border-gray-100 bg-white py-3 shadow-lg">
                {[
                  { name: "All Categories", href: "/categories" },
                  ...categories
                    .filter((c) => featured.includes(c.name))
                    .map((c) => ({
                      name: c.name,
                      href: `/categories/${c._id}`,
                    })),
                ].map((cat) => (
                  <Link
                    key={cat.href}
                    href={cat.href}
                    className="block px-5 py-2.5 text-gray-600 hover:bg-gray-50 hover:text-green-600"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <Link
            href="/brands"
            className={`text-sm font-medium text-gray-800 ${path === "/brands" ? "active" : ""} `}
          >
            Brands
          </Link>
        </nav>

        {/* Support */}
        <div className="hidden items-center gap-2 xl:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-600">
            <TbHeadsetFilled className="h-4 w-4" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Support</p>
            <p className="text-sm font-semibold text-gray-900">24/7 Help</p>
          </div>
        </div>

        {/* Icons */}
        <div className="ml-auto flex items-center gap-4 text-gray-700">
          <Link href="/wishlist" className="relative">
            <FiHeart className="h-5 w-5" />
            {numberOfWishlistItems !== 0 && (
              <div className="bg-emerald-600 size-6 rounded-full absolute -top-3.75 -inset-e-3.75 flex justify-center items-center text-white">
                {numberOfWishlistItems}
              </div>
            )}
          </Link>
          <Link href="/cart" className="relative">
            <FaCartShopping className="h-5 w-5" />
            {numberOfCartItems !== 0 && (
              <div className="bg-emerald-600 size-6 rounded-full absolute -top-3.75 -inset-e-3.75 flex justify-center items-center text-white">
                {numberOfCartItems}
              </div>
            )}
          </Link>
          {status === "unauthenticated" ? (
            <>
              <Link href="/login">
                <FaRegIdCard className="h-5 w-5 hidden md:flex" />
              </Link>
            </>
          ) : (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger className="outline-none">
                  <span className = "flex items-center gap-1 text-sm cursor-pointer hover:bg-gray-100 transition-colors rounded-full p-2.5" title = "Account">
                    <FaRegUserCircle className="h-4.5 w-4.5" />
                  </span>     
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 space-y-1">
                  <div className="flex items-center gap-3 px-2 py-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-700">
                      <FaRegUserCircle size={18} />
                    </span>
                    <span className="text-sm font-semibold">
                      {session?.user?.name}
                    </span>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className = "p-0">
                    <Link href="/profile/addresses" className="flex w-full px-2 py-1.5 items-center gap-2 text-gray-600 hover:text-green-600 hover:bg-green-100 ">
                      <FiUser /> My Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className = "p-0">
                    <Link href="/allorders" className="flex w-full px-2 py-1.5 items-center gap-2 text-gray-600 hover:text-green-600 hover:bg-green-100 ">
                      <FiPackage /> My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className = "p-0">
                    <Link href="/wishlist" className="flex w-full px-2 py-1.5 items-center gap-2 text-gray-600 hover:text-green-600 hover:bg-green-100 ">
                      <FiHeart /> My Wishlist
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className = "p-0">
                    <Link href="/profile/addresses" className="flex w-full px-2 py-1.5 items-center gap-2 text-gray-600 hover:text-green-600 hover:bg-green-100 ">
                      <FiMapPin /> Addresses
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className = "p-0" >
                    <Link href="/profile/settings" className="flex w-full px-2 py-1.5 items-center gap-2 text-gray-600 hover:text-green-600 hover:bg-green-100 ">
                      <FiSettings /> Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="flex items-center gap-2 text-red-600 focus:text-red-600"
                  >
                    <FiLogOut /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-green-600 text-white md:hidden"
          >
            {menuOpen ? (
              <FiX className="h-5 w-5" />
            ) : (
              <FiMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
          <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">
    <div className="mb-4 flex h-10 items-center rounded-full border border-gray-200 bg-gray-50 pl-4 pr-1">
      <input
        type="text"
        placeholder="Search for products, brands and more..."
        className="w-full bg-transparent text-sm text-gray-700 outline-none"
      />
      <button className="flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-white">
        <FiSearch className="h-4 w-4" />
      </button>
    </div>

    <nav className="flex flex-col gap-4">
      <Link
        href="/"
        onClick={function () { setMenuOpen(false); }}
        className="text-sm font-medium text-gray-800"
      >
        Home
      </Link>
      <Link
        href="/products"
        onClick={function () { setMenuOpen(false); }}
        className="text-sm font-medium text-gray-800"
      >
        Shop
      </Link>

      <button
        onClick={function () { setCatsOpen(!catsOpen); }}
        className="flex items-center justify-between text-sm font-medium text-gray-800"
      >
        Categories
        <FiChevronDown className={catsOpen ? "h-4 w-4 rotate-180 transition-transform" : "h-4 w-4 transition-transform"} />
      </button>
      {catsOpen && (
        <div className="flex flex-col gap-3 border-l-2 border-green-100 pl-4">
          <Link
            href="/categories"
            onClick={function () { setMenuOpen(false); }}
            className="text-sm text-gray-600"
          >
            All Categories
          </Link>
          {categories
            .filter(function (c) { return featured.includes(c.name); })
            .map(function (c) {
              return (
                <Link
                  key={c._id}
                  href={"/categories/" + c._id}
                  onClick={function () { setMenuOpen(false); }}
                  className="text-sm text-gray-600"
                >
                  {c.name}
                </Link>
              );
            })}
        </div>
      )}

      <Link
        href="/brands"
        onClick={function () { setMenuOpen(false); }}
        className="text-sm font-medium text-gray-800"
      >
        Brands
      </Link>

      <Link
        href="/wishlist"
        onClick={function () { setMenuOpen(false); }}
        className="flex items-center gap-2 text-sm font-medium text-gray-800"
      >
        <FiHeart className="h-5 w-5 text-red-500" /> Wishlist
        {numberOfWishlistItems !== 0 && (
          <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            {numberOfWishlistItems}
          </span>
        )}
      </Link>
      <Link
        href="/cart"
        onClick={function () { setMenuOpen(false); }}
        className="flex items-center gap-2 text-sm font-medium text-gray-800"
      >
        <FaCartShopping className="h-5 w-5 text-green-600" /> Cart
        {numberOfCartItems !== 0 && (
          <span className="ml-auto flex size-5 items-center justify-center rounded-full bg-green-600 text-xs text-white">
            {numberOfCartItems}
          </span>
        )}
      </Link>

      {status === "authenticated" ? (
        <div className="flex flex-col gap-4 border-t border-gray-100 pt-4">
          <span className="flex items-center gap-2 text-sm font-medium text-gray-800">
            <FaRegUserCircle className="h-5 w-5" /> {session?.user?.name}
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-medium text-red-600"
          >
            <FiLogOut /> Sign Out
          </button>
        </div>
      ) : (
        <Link
          href="/login"
          onClick={function () { setMenuOpen(false); }}
          className="text-sm font-medium text-gray-800"
        >
          Login
        </Link>
      )}
      <div className="mt-2 flex items-center gap-2 border-t border-gray-100 pt-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
          <TbHeadsetFilled className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-semibold text-gray-900">Need Help?</p>
          <p className="text-xs text-gray-500">Contact Support</p>
        </div>
      </div>
    </nav>
  </div>
)}
    
    </header>
  );
}
