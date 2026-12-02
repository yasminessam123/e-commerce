"use client"
import Link from "next/link";
import { FiStar, FiTruck, FiShield, FiUser, FiUserPlus } from "react-icons/fi";
import { FaStar, FaFacebook } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { myRegisterSchema, RegisterSchemaType } from "@/Schemas/auth.schema";
import { userRegister } from "@/actions/auth.action";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ImSpinner3 } from "react-icons/im";

const features = [
  {
    icon: FiStar,
    title: "Premium Quality",
    text: "Premium quality products sourced from trusted suppliers.",
  },
  {
    icon: FiTruck,
    title: "Fast Delivery",
    text: "Same-day delivery available in most areas",
  },
  {
    icon: FiShield,
    title: "Secure Shopping",
    text: "Your data and payments are completely secure",
  },
];

const inputClass =
  "h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-green-500 focus:ring-2 focus:ring-green-100 lg:h-10 lg:text-xs";

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-gray-700 lg:mb-1.5 lg:text-xs"
    >
      {children}
      <span className="text-gray-500">*</span>
    </label>
  );
}


export default function RegisterPage() {

  const router = useRouter();

 const form = useForm<RegisterSchemaType>({
  defaultValues: {
    name: "",
    email:"",
    password:"",
    rePassword:"",
    phone:""
  },
  resolver : zodResolver(myRegisterSchema)
});


const {register ,handleSubmit, reset , formState: { isSubmitting, errors }} = form


async function mySubmit(data : RegisterSchemaType){
  

 const isSuccessfully = await userRegister(data);

  if (isSuccessfully) {
    toast.success("Account created successfully");
    reset();
    await new Promise((resolve) => setTimeout(resolve, 1500));
    router.push("/login");
  } else {
    toast.error("Something went wrong, please try again");
  }

  
}


  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 lg:max-w-5xl">
      <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-6 lg:gap-8">
        {/* Left: welcome */}
        <div>
          <h1 className="text-center text-3xl font-bold text-gray-900 md:text-left md:text-2xl lg:text-3xl">
            Welcome to{" "}
            <span className="block text-green-600 sm:inline">FreshCart</span>
          </h1>
          <p className="mt-3 text-center text-base text-gray-600 md:text-left md:text-sm lg:text-base">
            Join thousands of happy customers who enjoy fresh groceries
            delivered right to their doorstep.
          </p>

          <ul className="mt-8 space-y-5 md:space-y-6 lg:space-y-5">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3 lg:gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600 md:h-10 md:w-10 lg:h-9 lg:w-9">
                  <Icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{title}</p>
                  <p className="mt-0.5 text-xs text-gray-600">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* Testimonial */}
          <div className="mt-8 rounded-xl border border-gray-100 p-4 md:rounded-none md:border-0 md:border-b md:px-0 md:pb-6 md:pt-0 lg:rounded-xl lg:border lg:bg-white lg:p-4 lg:shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                <FiUser className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-gray-800 lg:text-xs">
                  Sarah Johnson
                </p>
                <div className="mt-1 flex gap-0.5 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <FaStar key={n} className="h-3 w-3" />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs italic text-gray-600">
              &quot;FreshCart has transformed my shopping experience. The quality
              of the products is outstanding, and the delivery is always on
              time. Highly recommend!&quot;
            </p>
          </div>
        </div>

        {/* Right: form card */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-lg md:p-5 lg:p-6">
          <h2 className="text-center text-2xl font-semibold text-gray-800 lg:text-xl">
            Create Your Account
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600 lg:text-xs">
            Start your fresh journey with us today
          </p>

          {/* Social */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:mt-5">
            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50 lg:h-9 lg:text-xs"
            >
              <FcGoogle className="h-4 w-4" />
              Google
            </button>
            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50 lg:h-9 lg:text-xs"
            >
              <FaFacebook className="h-4 w-4 text-[#1877F2]" />
              Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="my-5 flex items-center gap-4">
            <span className="h-px flex-1 bg-gray-200" />
            <span className="text-xs text-gray-500">or</span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <form className="space-y-5 lg:space-y-4" onSubmit={handleSubmit(mySubmit)}>
            <div>
              <Label htmlFor="name">Name</Label>
              <input {...register("name")} id="name" type="text" placeholder="Ali" className={inputClass}  />
            </div>
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}

            <div>
              <Label htmlFor="email">Email</Label>
              <input
                {...register("email")}
                id="email"
                type="email"
                placeholder="ali@example.com"
                className={inputClass}
              />
            </div>
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}

            <div>
              <Label htmlFor="password">Password</Label>
              <input
                {...register("password")}
                id="password"
                type="password"
                placeholder="create a strong password"
                className={inputClass}
              />
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
              <div className="mt-3 flex items-center gap-3">
                <div className="h-1.5 flex-1 rounded-full bg-gray-200" />
                <span className="text-xs text-gray-600">Weak</span>
              </div>
              <p className="mt-1.5 text-xs text-gray-500">
                Must be at least 8 characters with numbers and symbols
              </p>
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <input
                {...register("rePassword")}
                id="confirmPassword"
                type="password"
                placeholder="confirm your password"
                className={inputClass}
              />
            </div>
            {errors.rePassword && <p className="mt-1 text-xs text-red-500">{errors.rePassword.message}</p>}

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <input
                {...register("phone")}
                id="phone"
                type="tel"
                placeholder="+1 234 567 8900"
                className={inputClass}
              />
            </div>
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}

            <label className="flex items-center gap-3 text-sm text-gray-700 lg:text-xs">
              <input
                type="checkbox"
                className="h-4 w-4 shrink-0 rounded border-gray-300 accent-green-600"
              />
              <span>
                I agree to the{" "}
                <Link href="/terms" className="text-green-600 hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-green-600 hover:underline">
                  Privacy Policy
                </Link>{" "}
                <span className="text-green-600">*</span>
              </span>
            </label>

            <button
              disabled={isSubmitting}
              type="submit"
              className="flex h-11 w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:bg-slate-800 rounded-lg bg-green-600 text-sm font-medium text-white transition-colors hover:bg-green-700 lg:h-10 lg:text-xs"
            >
               {isSubmitting ? (
               <ImSpinner3 className="animate-spin" />
                ) : (
              <>
                <FiUserPlus className="h-4 w-4" />
                Create My Account
              </>
               )}
            </button>
          </form>

           <div className="mt-6 border-t border-gray-100 pt-6 text-center text-sm text-gray-700 lg:text-xs">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-green-600 hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}