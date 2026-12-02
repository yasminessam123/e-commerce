
import Link from "next/link";
import { FaTruck , FaGift , FaPhoneAlt , FaUser  } from "react-icons/fa";
import { LuMail } from "react-icons/lu";
import { CiUser } from "react-icons/ci";

export default function TopBar() {
  return (
    <section className="border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-x-4 px-4  sm:px-6">
        {/* Left: promo messages */}
        <ul className="flex items-center gap-6">
          <li className="flex items-center gap-2">
            <FaTruck className="h-[11.25px] w-[13.5px] text-[#16A34A]" aria-hidden="true" />
            <span className='text-[#6A7282] text-sm font-medium leading-5 tracking-normal'>
              Free Shipping on Orders <span className="whitespace-nowrap">500 EGP</span>
            </span>
          </li>
          <li className="hidden items-center gap-2 md:flex">
            <FaGift className="h-[11.25px] w-[13.5px] text-[#16A34A]" aria-hidden="true" />
            <span className='text-[#6A7282] text-sm font-medium leading-5 tracking-normal'>New Arrivals Daily</span>
          </li>
        </ul>

        {/* Right: contact + auth */}
        <div className="flex items-center gap-5">
          <Link
            href="tel:+18001234567"
            className="hidden items-center gap-2 text-[#6A7282] transition-colors hover:text-green-600 lg:flex"
          >
            <FaPhoneAlt className="h-3 w-3" aria-hidden="true" />
            <span className='leading-5 text-sm font-medium'>+1 (800) 123-4567</span>
          </Link>

          <Link
            href="mailto:support@freshcart.com"
            className="hidden items-center gap-2 text-[#6A7282] transition-colors hover:text-green-600 lg:flex"
          >
            <LuMail  className="h-2.5 w-3" aria-hidden="true" />
            <span className='leading-5 text-sm font-medium'>support@freshcart.com</span>
          </Link>

          {/* Divider */}
          <span className="hidden h-5 w-px bg-gray-200 lg:block" aria-hidden="true" />

          <div className="flex items-center  gap-5">
            <Link
              href="/login"
              className="flex items-center gap-1.5 text-[#4A5565] transition-colors hover:text-green-600"
            >
              <CiUser className="h-12 w-[10.5px]" aria-hidden="true" />
              <span className='font-medium text-sm leading-5'>Sign In</span>
            </Link>

            <Link
              href="/register"
              className="flex  items-center gap-1.5 text-[#4A5565] transition-colors hover:text-green-600"
            >
              <FaUser className="h-12 w-[10.5px]" aria-hidden="true" />
              <span className='font-medium text-sm leading-5'>Sign Up</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}