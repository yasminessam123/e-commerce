import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Order } from "@/api/Types/order.type";
import OrderCard from "../_components/OrderCard/OrderCard";
import { getUserOrders } from "@/actions/order.action";



export default async function AllOrder() {
 const orders = await getUserOrders();

if (orders === null) {
  return <p className="p-8 text-center text-sm">Something went wrong. Please try again.</p>;
}

const allOrders: Order[] = orders;

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-4">
      <div className="mx-auto max-w-4xl">
        {/* breadcrumb */}
        <nav className="text-[11px] text-gray-500">
          <Link href="/" className="hover:text-green-700">
            Home
          </Link>
          <span className="mx-1">/</span>
          <span className="font-semibold text-gray-800">My Orders</span>
        </nav>

        {/* title row */}
        <div className="mt-3 flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-white">
              <ShoppingBag size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight text-gray-900">
                My Orders
              </h1>
              <p className="mt-1 text-xs text-gray-500">
                Track and manage your {allOrders.length}{" "}
                {allOrders.length === 1 ? "order" : "orders"}
              </p>
            </div>
          </div>

          <Link
            href="/"
            className="mt-2 flex items-center gap-1.5 text-xs font-medium text-green-700 hover:text-green-800"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Continue Shopping
          </Link>
        </div>

        {/* list */}
        <section className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          {allOrders.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <p className="text-sm font-semibold text-gray-800">
                No orders yet
              </p>
              <p className="mt-1 text-xs text-gray-500">
                When you place an order, it will show up here.
              </p>
            </div>
          ) : (
            allOrders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))
          )}
        </section>
      </div>
    </main>
  );
}




