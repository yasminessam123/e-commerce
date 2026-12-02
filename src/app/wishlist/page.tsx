import { getWishlist } from "@/actions/wishlist.action";
import Image from "next/image";
import Link from "next/link";
import { FaHeart } from "react-icons/fa";
import {
  FiArrowLeft,
  FiArrowRight,
  FiPackage,
  FiHeart,
} from "react-icons/fi";
import WishlistActions from "../_components/WishlistActions/WishlistActions";


const cols =
  "md:grid md:grid-cols-[1fr_110px_100px_180px] lg:grid-cols-[1fr_140px_140px_220px]";

export default async function WishlistPage() {

    const products = await getWishlist();
  
  
  if (products?.length === 0) {
    return (
      <div className="bg-gray-50">
        <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center px-4 py-20 text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-gray-100 text-gray-400">
            <FiHeart className="h-9 w-9" />
          </div>

          <h2 className="mt-8 text-xl font-bold text-gray-900">
            Your wishlist is empty
          </h2>
          <p className="mt-3 text-sm text-gray-500">
            Browse products and save your favorites here. 
          </p>

          <Link
            href="/products"
            className="mt-8 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-green-600 font-semibold text-white transition-colors hover:bg-green-700"
          >
            Browse Products
            <FiArrowRight className="h-4 w-4" />
          </Link>


        </div>
      </div>
    );
  }

  return (
    <div className="bg-green-50/40">
      {/* Header */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <nav className="mb-3 flex items-center gap-2 text-xs text-gray-500">
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-900">Wishlist</span>
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <FaHeart className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-xs text-gray-500">
                {products?.length} items saved
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* List */}
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="space-y-3 md:space-y-0 md:overflow-hidden md:rounded-xl md:border md:border-gray-100 md:bg-white md:shadow-sm">
          {/* Table head (md and up) */}
          <div
            className={`hidden bg-gray-50 px-6 py-3 text-xs font-medium text-gray-500 ${cols}`}
          >
            <span>Product</span>
            <span className="text-center">Price</span>
            <span className="text-center">Status</span>
            <span className="text-center">Actions</span>
          </div>

          {products?.map((product) => (
            <div
              key={product.id}
              className={`rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:items-center md:rounded-none md:border-0 md:border-b md:border-gray-100 md:px-6 md:py-4 md:shadow-none md:last:border-b-0 ${cols}`}
            >
              {/* Product */}
              <div className="flex items-center gap-4">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-gray-50 text-gray-300">
                  {product.imageCover ? (
                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      fill
                      sizes="64px"
                      className="object-contain p-1"
                    />
                  ) : (
                    <FiPackage className="h-6 w-6" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="line-clamp-2 text-sm font-medium text-gray-900">
                    {product.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">{product.category?.name}</p>
                </div>
              </div>

              {/* Price */}
              <div className="mt-3 flex items-start gap-2 md:mt-0 md:flex-col md:items-center md:gap-0">
                <span className="text-xs text-gray-500 md:hidden">Price:</span>
                <div className="md:text-center">
                  <p className="text-sm font-bold text-gray-900">
                    {product.price} EGP
                  </p>
                </div>
              </div>

              {/* Status */}
              <div className="mt-2 flex items-center gap-2 md:mt-0 md:justify-center">
                <span className="text-xs text-gray-500 md:hidden">Status:</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              {/* Actions */}
              <div className="mt-4 flex items-center gap-2 md:mt-0 md:justify-end">
                 <WishlistActions productId={product._id} />
              </div>
             
            </div>
          ))}
        </div>

        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 text-xs text-gray-600 hover:text-green-600"
        >
          <FiArrowLeft className="h-3.5 w-3.5" />
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
