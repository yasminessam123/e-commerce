"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FiMail,
  FiLock,
  FiEye,
  FiTruck,
  FiShield,
  FiClock,
  FiUsers,
} from "react-icons/fi";
import { FaStar, FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import img from "../../../assets/images/2e5810ff3e-e750761ebcd4ae5907db.png";
import { LoginSchemaType, myLoginSchema } from "@/Schemas/auth.schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { ImSpinner3 } from "react-icons/im";
import { toast } from "sonner";

const highlights = [
  { icon: FiTruck, label: "Free Delivery" },
  { icon: FiShield, label: "Secure Payment" },
  { icon: FiClock, label: "24/7 Support" },
];

const inputClass =
  "h-11 w-full rounded-lg border border-gray-200 bg-white pl-10 pr-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100";

const socialClass =
  "flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50";

export default function LoginPage() {
  const router = useRouter();
  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(myLoginSchema),
  });

  const { register, handleSubmit, reset , formState: { isSubmitting , errors }} = form;

  async function mySubmit(data: LoginSchemaType) {
    

    const response = await signIn("credentials", {
      ...data,
      redirect: false,
      callbackUrl: "/",
    });

    if (response?.ok) {
      toast.success("Logged in successfully");
      reset();
      await new Promise((resolve) => setTimeout(resolve, 3000));
      router.push("/");
    } else {
      toast.error("Incorrect email or password");
    }
  }

  

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 lg:max-w-5xl">
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-6 lg:gap-10">
        {/* Left: illustration (hidden on mobile) */}
        <div className="hidden md:block">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-white shadow-lg">
            {/* حطي صورتك في public/images/login-cart.png */}
            <Image
              src={img}
              alt="Fresh groceries in a shopping cart"
              fill
              priority
              sizes="(min-width: 1024px) 480px, 50vw"
              className="object-cover"
            />
          </div>

          <h1 className="mt-6 text-center text-xl font-bold text-gray-900 lg:text-2xl">
            FreshCart - Your One-Stop Shop for Fresh Products
          </h1>
          <p className="mt-3 text-center text-sm text-gray-600 lg:text-base">
            Join thousands of happy customers who trust FreshCart for their
            daily grocery needs
          </p>

          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {highlights.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-1.5 text-xs text-gray-600"
              >
                <Icon className="h-3.5 w-3.5 text-green-600" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: sign in card */}
        <div className="mx-auto w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-xl md:max-w-none lg:p-8">
          {/* Logo */}
          <p className="text-center text-2xl font-extrabold">
            <span className="text-green-600">Fresh</span>
            <span className="text-gray-900">Cart</span>
          </p>

          <h2 className="mt-3 text-center text-xl font-bold text-gray-900">
            Welcome Back!
          </h2>
          <p className="mt-1.5 text-center text-xs text-gray-600 sm:text-sm">
            Sign in to continue your fresh shopping experience
          </p>

          {/* Social */}
          <div className="mt-6 space-y-3">
            <button type="button" className={socialClass}>
              <FcGoogle className="h-4 w-4" />
              Continue with Google
            </button>
            <button type="button" className={socialClass}>
              <FaFacebook className="h-4 w-4 text-[#1877F2]" />
              Continue with Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-gray-200" />
            <span className="text-[10px] font-medium uppercase tracking-wide text-gray-500">
              Or continue with email
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <form  className="space-y-4" onSubmit={handleSubmit(mySubmit)}>
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-gray-700"
              >
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  {...register("email")}
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className={inputClass}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-medium text-gray-700"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-green-600 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  {...register("password")}
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className={`${inputClass} pr-10`}
                />
                <button
                  type="button"
                  aria-label="Show password"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <FiEye className="h-4 w-4" />
                </button>
              </div>
              {errors.password && (
                 <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs text-gray-700">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 accent-green-600"
              />
              Keep me signed in
            </label>

            <button
              disabled = {isSubmitting}
              type="submit"
              className="flex h-11 w-full disabled:bg-slate-800 disabled:cursor-not-allowed items-center justify-center rounded-lg bg-green-600 text-sm font-semibold text-white shadow-md shadow-green-200 transition-colors hover:bg-green-700"
            >
              {isSubmitting ? <ImSpinner3 className = "animate-spin"/> : "Sign In"  }
              
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-700 sm:text-sm">
            New to FreshCart?{" "}
            <Link
              href="/register"
              className="font-semibold text-green-600 hover:underline"
            >
              Create an account
            </Link>
          </p>

          {/* Trust badges */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <FiLock className="h-3 w-3" />
              SSL Secured
            </span>
            <span className="flex items-center gap-1.5">
              <FiUsers className="h-3 w-3" />
              50K+ Users
            </span>
            <span className="flex items-center gap-1.5">
              <FaStar className="h-3 w-3 text-yellow-400" />
              4.9 Rating
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
