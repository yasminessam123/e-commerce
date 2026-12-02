import { Order } from "@/api/Types/order.type";
import {
  Banknote,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  MapPin,
  Package,
  Phone,
  Receipt,
  Truck,
} from "lucide-react";




type Status = "processing" | "on-the-way" | "delivered";


function getStatus(order: Order): Status {
  if (order.isDelivered) return "delivered";
  if (order.isPaid) return "on-the-way";
  return "processing";
}

const statusConfig: Record<
  Status,
  { label: string; className: string; icon: React.ReactNode }
> = {
  processing: {
    label: "Processing",
    className: "bg-orange-50 text-orange-600",
    icon: <Clock size={10} />,
  },
  "on-the-way": {
    label: "On the way",
    className: "bg-sky-50 text-sky-600",
    icon: <Truck size={10} />,
  },
  delivered: {
    label: "Delivered",
    className: "bg-green-50 text-green-600",
    icon: <CheckCircle2 size={10} />,
  },
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

const money = (n: number) => n.toLocaleString("en-US");

function Thumb({
  src,
  alt,
  size = "lg",
}: {
  src?: string;
  alt: string;
  size?: "lg" | "sm";
}) {
  const dim = size === "lg" ? "h-14 w-14" : "h-9 w-9";
  return (
    <div
      className={`${dim} shrink-0 overflow-hidden rounded-lg border border-gray-100 bg-gray-50`}
    >
      {src && (
        <img src={src} alt={alt} className="h-full w-full object-contain" />
      )}
    </div>
  );
}



export default function OrderCard({ order }: { order: Order }) {
  const status = statusConfig[getStatus(order)];
  const itemsCount = order.cartItems.reduce((sum, i) => sum + i.count, 0);
  const extra = order.cartItems.length - 1;
  const firstProduct = order.cartItems[0]?.product;
  const subtotal = order.totalOrderPrice - order.taxPrice - order.shippingPrice;

  return (
    <details
      name="orders"
      className="group border-b border-gray-100 last:border-b-0"
    >
      <summary className="flex cursor-pointer list-none items-start gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <div className="relative">
          <Thumb
            src={firstProduct?.imageCover}
            alt={firstProduct?.title ?? "Order"}
          />
          {extra > 0 && (
            <span className="absolute -left-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gray-800 px-1 text-[9px] font-bold text-white">
              +{extra}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${status.className}`}
          >
            {status.icon}
            {status.label}
          </span>

          <p className="mt-1 text-xs font-bold text-gray-900">
            <span className="text-gray-400">#</span> {order.id}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-gray-500">
            <span className="flex items-center gap-1">
              <Calendar size={10} /> {formatDate(order.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Package size={10} /> {itemsCount}{" "}
              {itemsCount === 1 ? "item" : "items"}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={10} /> {order.shippingAddress?.city ?? "—"}
            </span>
          </div>

          <p className="mt-2 text-base font-bold text-gray-900">
            {money(order.totalOrderPrice)}{" "}
            <span className="text-[10px] font-medium text-gray-400">EGP</span>
          </p>
        </div>

        <div className="flex flex-col items-end justify-between self-stretch">
          <span
            title={order.paymentMethodType === "card" ? "Card" : "Cash"}
            className={`flex h-6 w-6 items-center justify-center rounded-md ${
              order.paymentMethodType === "card"
                ? "bg-purple-50 text-purple-600"
                : "bg-gray-100 text-gray-500"
            }`}
          >
            {order.paymentMethodType === "card" ? (
              <CreditCard size={12} />
            ) : (
              <Banknote size={12} />
            )}
          </span>

          <span className="flex items-center gap-1 rounded-md border border-gray-200 bg-white px-3 py-1.5 text-[11px] font-semibold text-gray-700 transition group-open:border-green-600 group-open:bg-green-600 group-open:text-white">
            <span className="group-open:hidden">Details</span>
            <span className="hidden group-open:inline">Hide</span>
            <ChevronDown
              size={12}
              className="transition-transform group-open:rotate-180"
            />
          </span>
        </div>
      </summary>

      {/* details */}
      <div className="bg-green-50/40 px-4 pb-4">
        <div className="flex items-center gap-1.5 py-3 text-[11px] font-semibold text-gray-800">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-green-100 text-green-700">
            <Package size={10} />
          </span>
          Order Items
        </div>

        <ul className="divide-y divide-gray-100 rounded-lg border border-gray-100 bg-white">
          {order.cartItems.map((item) => (
            <li key={item._id} className="flex items-center gap-3 p-3">
              <Thumb
                src={item.product?.imageCover}
                alt={item.product?.title ?? "Product"}
                size="sm"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-gray-800">
                  {item.product?.title}
                </p>
                <p className="text-[10px] text-gray-500">
                  {item.count} × {money(item.price)} EGP
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-900">
                  {money(item.count * item.price)}
                </p>
                <p className="text-[9px] text-gray-400">EGP</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-gray-100 bg-white p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-800">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-blue-100 text-blue-600">
                <MapPin size={10} />
              </span>
              Delivery Address
            </div>
            <p className="mt-2 text-xs font-semibold text-gray-900">
              {order.shippingAddress?.city ?? "—"}
            </p>
            <p className="text-[11px] text-gray-500">
              {order.shippingAddress?.details ?? "—"}
            </p>
            <p className="mt-2 flex items-center gap-1 text-[11px] text-gray-500">
              <Phone size={10} /> {order.shippingAddress?.phone ?? "—"}
            </p>
          </div>

          <div className="rounded-lg border border-amber-100 bg-amber-50 p-3">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-gray-800">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-orange-100 text-orange-600">
                <Receipt size={10} />
              </span>
              Order Summary
            </div>
            <dl className="mt-2 space-y-1 text-[11px] text-gray-600">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-medium text-gray-800">
                  {money(subtotal)} EGP
                </dd>
              </div>
              {order.taxPrice > 0 && (
                <div className="flex justify-between">
                  <dt>Tax</dt>
                  <dd className="font-medium text-gray-800">
                    {money(order.taxPrice)} EGP
                  </dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="font-medium text-gray-800">
                  {order.shippingPrice === 0
                    ? "Free"
                    : `${money(order.shippingPrice)} EGP`}
                </dd>
              </div>
              <div className="flex justify-between border-t border-amber-200 pt-1.5 text-xs font-bold text-gray-900">
                <dt>Total</dt>
                <dd className="text-green-700">
                  {money(order.totalOrderPrice)} EGP
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </details>
  );
}