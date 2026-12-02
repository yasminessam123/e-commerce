"use client";

import { useContext, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Banknote,
  Building2,
  Check,
  CreditCard,
  Home,
  Info,
  Lock,
  MapPin,
  Phone,
  Receipt,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { checkoutSchema, CheckoutSchemaType } from "@/Schemas/checkout.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { cashPayment, onlinePayment } from "@/actions/checkout.action";
import { useParams, useRouter } from "next/navigation";
import { CartContext } from "@/context/CartContext";
import { toast } from "sonner";


/* ----------------------------- placeholder data ----------------------------- */

const savedAddresses = [
  { id: 1, city: "Sadat City", street: "Sadat City", phone: "01097514862" },
];

const cartItems = [
  { id: 1, name: "Woman Shawl", qty: 2, price: 149, image: "" },
  {
    id: 2,
    name: "Woman Standart Fit Knitted Cardigan",
    qty: 1,
    price: 499,
    image: "",
  },
  { id: 3, name: "Woman Shawl", qty: 2, price: 598, image: "" },
];

/* -------------------------------- small parts ------------------------------- */

function CardHeader({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="bg-linear-to-r from-green-600 to-green-700 px-5 py-3 text-white">
      <div className="flex items-center gap-2 text-sm font-semibold">
        {icon}
        {title}
      </div>
      <p className="mt-0.5 text-xs text-green-50/90">{subtitle}</p>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function Radio({ checked }: { checked: boolean }) {
  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
        checked ? "border-green-500 bg-green-500 text-white" : "border-gray-300"
      }`}
    >
      {checked && <Check size={12} strokeWidth={3} />}
    </span>
  );
}

const inputWrap =
  "flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5 focus-within:border-green-500 focus-within:ring-1 focus-within:ring-green-500";

/* ---------------------------------- page ------------------------------------ */

export default function CheckoutPage() {

  
  const [selectedAddress, setSelectedAddress] = useState<number | "new">(1);
  const [payment, setPayment] = useState<"cod" | "online">("cod");
  const {id} : {id : string}= useParams();
  const router = useRouter();
  const {setnumberOfItems} = useContext(CartContext)

    const form = useForm<CheckoutSchemaType>({
    defaultValues: {
      details : "",
      phone : "",
      city : ""
    },
    resolver: zodResolver(checkoutSchema),
   });

  const { register, handleSubmit, reset , formState: { isSubmitting , errors }} = form;

    async function mySubmit(data: CheckoutSchemaType) {
     if (payment === "online") {
    const res = await onlinePayment(id, "", data);
    if (res.status === "success") {
      window.location.href = res.session.url;
    }
  } else {
    const res = await cashPayment(id, data);
    if (res?.status === "success") {
      toast.success("Order placed successfully", { position: "top-center", duration: 2000 });
      setnumberOfItems(0);
      router.push("/allorders");
    } else {
      toast.error("Something went wrong", { position: "top-center", duration: 2000 });
    }
  }
}

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-4">
      <div className="mx-auto max-w-6xl">
        {/* breadcrumb */}
        <nav className="text-[11px] text-gray-500">
          <Link href="/" className="hover:text-green-700">
            Home
          </Link>
          <span className="mx-1">/</span>
          <Link href="/cart" className="hover:text-green-700">
            Cart
          </Link>
          <span className="mx-1">/</span>
          <span className="font-semibold text-gray-800">Checkout</span>
        </nav>

        {/* title row */}
        <div className="mt-3 flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-white">
              <Receipt size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight text-gray-900">
                Complete Your Order
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Review your items and complete your purchase
              </p>
            </div>
          </div>

          <Link
            href="/cart"
            className="mt-2 flex items-center gap-1.5 text-xs font-medium text-green-700 hover:text-green-800"
          >
            <ArrowLeft size={14} />
            Back to Cart
          </Link>
        </div>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          {/* ------------------------------ left column ------------------------------ */}
          <div className="space-y-5">
            {/* shipping address */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <CardHeader
                icon={<Home size={15} />}
                title="Shipping Address"
                subtitle="Where should we deliver your order?"
              />
               <div className="space-y-4 p-5">
                
              <div className="flex items-start gap-3 rounded-lg bg-green-50 px-3 py-3">
                <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <Info size={12} />
                </span>
                <div>
                  <p className="text-xs font-semibold text-blue-700">
                    Delivery Information
                  </p>
                  <p className="text-[11px] text-blue-600">
                    Please ensure your address is accurate for smooth delivery
                  </p>
                </div>
              </div>
              
                <Field label="City" required>
                  <div className={inputWrap}>
                    <Building2 size={15} className="text-gray-400" />
                    <input
                      {...register("city")}
                      type="text"
                      placeholder="e.g. Cairo, Alexandria, Giza"
                      className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                      />
                  </div>
                </Field>
                {errors.city && (
                      <p className="mt-1 text-xs text-red-500">
                      {errors.city.message}
                      </p>
                )}

                <Field label="Street Address" required>
                  <div className={`${inputWrap} items-start`}>
                    <MapPin size={15} className="mt-1 text-gray-400" />
                    <textarea
                      {...register("details")}
                      rows={3}
                      placeholder="Street name, building number, floor, apartment..."
                      className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-gray-400"
                      />
                  </div>
                </Field>
                {errors.details && (
                   <p className="mt-1 text-xs text-red-500">
                   {errors.details.message}
                   </p>
                )}

                <Field label="Phone Number" required>
                  <div className={inputWrap}>
                    <Phone size={15} className="text-gray-400" />
                    <input
                      {...register("phone")}
                      type="tel"
                      placeholder="01xxxxxxxxx"
                      className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
                      />
                    <span className="whitespace-nowrap text-[10px] text-gray-400">
                      Egyptian numbers only
                    </span>
                  </div>
                </Field>
                {errors.phone && (
                   <p className="mt-1 text-xs text-red-500">
                   {errors.phone.message}
                   </p>
                )}
           </div>
            </section>

            {/* payment method */}
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <CardHeader
                icon={<CreditCard size={15} />}
                title="Payment Method"
                subtitle="Choose how you'd like to pay"
              />

              <div className="space-y-3 p-5">
                <button
                  type="button"
                  onClick={() => setPayment("cod")}
                  className={`flex w-full items-center gap-3 rounded-lg border-2 p-3 text-left transition ${
                    payment === "cod"
                      ? "border-green-500 bg-green-50/60"
                      : "border-gray-200 hover:border-green-300"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      payment === "cod"
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <Banknote size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-gray-900">
                      Cash on Delivery
                    </span>
                    <span className="block text-[11px] text-gray-500">
                      Pay when your order arrives at your doorstep
                    </span>
                  </span>
                  <Radio checked={payment === "cod"} />
                </button>

                <button
                  type="button"
                  onClick={() => setPayment("online")}
                  className={`flex w-full items-center gap-3 rounded-lg border-2 p-3 text-left transition ${
                    payment === "online"
                      ? "border-green-500 bg-green-50/60"
                      : "border-gray-200 hover:border-green-300"
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      payment === "online"
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <CreditCard size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-gray-900">
                      Pay Online
                    </span>
                    <span className="block text-[11px] text-gray-500">
                      Secure payment with Credit/Debit Card via Stripe
                    </span>
                    <span className="mt-1.5 flex gap-1">
                      <span className="h-3 w-5 rounded-sm bg-blue-700" />
                      <span className="h-3 w-5 rounded-sm bg-red-500" />
                      <span className="h-3 w-5 rounded-sm bg-blue-500" />
                    </span>
                  </span>
                  <Radio checked={payment === "online"} />
                </button>

                <div className="flex items-center gap-3 rounded-lg bg-gray-50 px-3 py-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <ShieldCheck size={14} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-green-800">
                      Secure &amp; Encrypted
                    </p>
                    <p className="text-[11px] text-green-700">
                      Your payment info is protected with 256-bit SSL encryption
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ------------------------------ right column ----------------------------- */}
          <aside className="lg:sticky lg:top-4">
            <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
              <CardHeader
                icon={<ShoppingBag size={15} />}
                title="Order Summary"
                subtitle="4 items"
              />

              <div className="p-5">
                <ul className="max-h-48 space-y-2 overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 rounded-lg bg-gray-50 p-2"
                    >
                      <div className="h-9 w-9 shrink-0 overflow-hidden rounded-md bg-gray-200">
                        {item.image && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11px] font-semibold text-gray-800">
                          {item.name}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {item.qty} × {item.price} EGP
                        </p>
                      </div>
                      <span className="text-xs font-bold text-gray-900">
                        {item.qty * item.price}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-xs">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-800">1,994 EGP</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span className="flex items-center gap-1.5">
                      <Truck size={13} className="text-gray-400" />
                      Shipping
                    </span>
                    <span className="font-bold text-green-600">FREE</span>
                  </div>
                  <div className="flex items-end justify-between border-t border-gray-100 pt-3">
                    <span className="text-sm font-bold text-gray-900">
                      Total
                    </span>
                    <span className="text-xl font-bold text-green-600">
                      1,994{" "}
                      <span className="text-[10px] font-medium text-gray-500">
                        EGP
                      </span>
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleSubmit(mySubmit)}
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-5 flex w-full disabled:bg-slate-800 disabled:text-white disabled:cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-linear-to-r from-green-600 to-green-700 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:from-green-700 hover:to-green-800  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
                >
                  <ShoppingBag size={15} />
                  {isSubmitting ? "Processing..." : "Place Order"}
                </button>

                <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-gray-500">
                  <span className="flex items-center gap-1">
                    <Lock size={11} className="text-green-600" /> Secure
                  </span>
                  <span className="flex items-center gap-1">
                    <Truck size={11} className="text-blue-600" /> Fast Delivery
                  </span>
                  <span className="flex items-center gap-1">
                    <RotateCcw size={11} className="text-orange-500" /> Easy
                    Returns
                  </span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
