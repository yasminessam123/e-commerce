"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FiShoppingCart,
  FiShoppingBag,
  FiTruck,
  FiTag,
  FiLock,
  FiShield,
  FiTrash2,
  FiMinus,
  FiPlus,
  FiCheck,
  FiArrowLeft,
  FiArrowRight,
  FiPackage,
} from "react-icons/fi";
import { FaBoxOpen } from "react-icons/fa";
import { useEffect, useState, useContext } from "react";
import {
  clearCart,
  deleteProduct,
  getLoggedUserCart,
  updateProductQuantity,
} from "@/actions/cart.action";
import { CartData } from "@/api/Types/product.type";
import { toast } from "sonner";
import { ImSpinner3 } from "react-icons/im";
import { CartContext } from "@/context/CartContext";

export default function page() {
  const [productDetails, setproductDetails] = useState<CartData | null>(null);
  const { numberOfCartItems, setnumberOfItems } = useContext(CartContext);
  const [cartId , setcartId] = useState("");

  async function getUserCart() {
    const res = await getLoggedUserCart();
    setcartId(res.cartId)
    if (res.status === "success") {
      setproductDetails(res.data);
    }
  }

  async function updateProduct(id: string, newCount: number, sign: string) {
    const res = await updateProductQuantity({ productId: id, count: newCount });
    if (res.status === "success") {
      if (sign === "+") {
        setnumberOfItems(numberOfCartItems + 1);
      } else {
        setnumberOfItems(numberOfCartItems - 1);
      }

      toast.success(res.message, { position: "top-center", duration: 2000 });
      setproductDetails(res.data);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }

  async function deleteProductCart(productId: string, count: number) {
    const res = await deleteProduct(productId);
    if (res.status === "success") {
      setnumberOfItems(numberOfCartItems - count);
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setproductDetails(res.data);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }

  async function clearProductsCart() {
    const res = await clearCart();
    if (res.status === "success") {
      setnumberOfItems(0);
      toast.success(res.message, { position: "top-center", duration: 2000 });
      setproductDetails(res.data);
    } else {
      toast.error(res.message, { position: "top-center", duration: 2000 });
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  const products = productDetails?.products ?? [];
  const subtotal = (productDetails?.totalCartPrice ?? 0).toLocaleString(
    "en-US",
  );

  if (!productDetails) {
    return (
      <div className="flex h-screen items-center justify-center">
        <ImSpinner3 className="animate-spin text-7xl" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-white">
        <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
          <div className="flex h-40 w-40 items-center justify-center rounded-full bg-gray-100 text-gray-300">
            <FaBoxOpen className="h-14 w-14" />
          </div>

          <h1 className="mt-10 text-2xl font-bold text-gray-900">
            Your cart is empty
          </h1>
          <p className="mt-4 text-gray-500">
            Looks like you haven&apos;t added anything to your cart yet.
            <br />
            Start exploring our products!
          </p>

          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-200 transition-colors hover:bg-green-700"
          >
            Start Shopping
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-green-600">
            Home
          </Link>
          <span>/</span>
          <span className="font-medium text-gray-900">Shopping Cart</span>
        </nav>

        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
            <FiShoppingCart className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
        </div>
        <p className="mt-2 text-sm text-gray-500">
          You have{" "}
          <span className="font-semibold text-green-600">
            {products.length} items
          </span>{" "}
          in your cart
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-[1fr_260px] md:items-start lg:grid-cols-[1fr_380px]">
          {/* Items */}
          <div>
            <div className="space-y-4">
              {products.map((product) => (
                <div
                  key={product.product.id}
                  className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
                >
                  {/* Image */}
                  <div className="relative shrink-0 self-start pb-2">
                    <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border border-gray-100 bg-gray-50 text-gray-300 sm:h-24 sm:w-24">
                      {product.product.imageCover ? (
                        <Image
                          src={product.product.imageCover}
                          alt={product.product.title}
                          fill
                          sizes="96px"
                          className="object-contain p-1"
                        />
                      ) : (
                        <FiPackage className="h-6 w-6" />
                      )}
                    </div>
                    <span className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-green-600 px-2 py-0.5 text-[9px] font-medium text-white">
                      <FiCheck className="h-2.5 w-2.5" />
                      In Stock
                    </span>
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-gray-900 sm:text-base">
                      {product.product.title}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <span className="rounded bg-green-50 px-2 py-0.5 text-[10px] font-medium text-green-700">
                        {product.product.category.name}
                      </span>
                      <span className="text-[10px] text-gray-400">• SKU:</span>
                    </div>

                    <p className="mt-2">
                      <span className="text-sm font-bold text-green-600 sm:text-base">
                        {product.price} EGP
                      </span>{" "}
                      <span className="text-[11px] text-gray-400">
                        per unit
                      </span>
                    </p>

                    <div className="mt-3 flex items-end justify-between gap-3">
                      {/* Quantity */}
                      <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white p-0.5">
                        <button
                          onClick={() =>
                            updateProduct(
                              product.product.id,
                              product.count - 1,
                              "-",
                            )
                          }
                          aria-label="Decrease quantity"
                          className={`flex h-8 w-8 items-center justify-center cursor-pointer ${
                            product.count === 1
                              ? "text-gray-300"
                              : "text-gray-600"
                          }`}
                        >
                          <FiMinus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium text-gray-900">
                          {product.count}
                        </span>
                        <button
                          onClick={() =>
                            updateProduct(
                              product.product.id,
                              product.count + 1,
                              "+",
                            )
                          }
                          aria-label="Increase quantity"
                          className="flex h-8 w-8 items-center justify-center cursor-pointer rounded-md bg-green-600 text-white hover:bg-green-700"
                        >
                          <FiPlus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Total + remove */}
                      <div className="flex items-end gap-3">
                        <div className="text-right leading-tight">
                          <p className="text-[10px] text-gray-400">Total</p>
                          <p className="text-base font-bold text-gray-900 sm:text-lg">
                            {(product.count * product.price).toLocaleString(
                              "en-US",
                            )}
                            <span className="ml-0.5 text-[10px] font-normal text-gray-400">
                              EGP
                            </span>
                          </p>
                        </div>
                        <button
                          onClick={() =>
                            deleteProductCart(product.product.id, product.count)
                          }
                          aria-label="Remove item"
                          className="flex h-9 w-9 items-center justify-center cursor-pointer rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-100"
                        >
                          <FiTrash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom actions */}
            <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4 text-xs text-gray-500">
              <Link
                href="/products"
                className="flex items-center gap-1.5 text-green-600 hover:text-green-700"
              >
                <FiArrowLeft className="h-3.5 w-3.5" />
                Continue Shopping
              </Link>
              <button
                onClick={() => clearProductsCart()}
                className="flex items-center gap-1.5 hover:text-red-500"
              >
                <FiTrash2 className="h-3.5 w-3.5" />
                Clear all items
              </button>
            </div>
          </div>

          {/* Order summary */}
          <aside className="h-fit overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm md:sticky md:top-24">
            <div className="bg-linear-to-r from-green-600 to-green-700 px-5 py-4 text-white">
              <p className="flex items-center gap-2 text-sm font-bold">
                <FiShoppingBag className="h-4 w-4" />
                Order Summary
              </p>
              <p className="mt-1 text-xs text-green-100">
                {products.length} items in your cart
              </p>
            </div>

            <div className="p-5">
              {/* Free shipping */}
              <div className="flex items-center gap-3 rounded-lg bg-green-50 p-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <FiTruck className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-green-700">
                    Free Shipping!
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    You qualify for free delivery
                  </p>
                </div>
              </div>

              {/* Totals */}
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Subtotal</dt>
                  <dd className="font-medium text-gray-900">{subtotal} EGP</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Shipping</dt>
                  <dd className="font-medium text-green-600">FREE</dd>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                  <dt className="font-semibold text-gray-900">Total</dt>
                  <dd className="text-xl font-bold text-gray-900">
                    {subtotal}
                    <span className="ml-0.5 text-xs font-normal text-gray-400">
                      EGP
                    </span>
                  </dd>
                </div>
              </dl>

              <button className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-gray-200 text-xs text-gray-700 transition-colors hover:border-green-500 hover:text-green-600">
                <FiTag className="h-3.5 w-3.5" />
                Apply Promo Code
              </button>

              <Link href={`/checkout/${cartId}`}>
              <button className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-linear-to-r from-green-600 to-green-700 text-sm font-semibold text-white shadow-md shadow-green-200 transition-opacity hover:opacity-90">
                <FiLock className="h-4 w-4" />
                Secure Checkout
              </button>
              </Link>

              <div className="mt-4 flex items-center justify-center gap-4 text-[11px] text-gray-500">
                <span className="flex items-center gap-1.5">
                  <FiShield className="h-3.5 w-3.5 text-green-600" />
                  Secure Payment
                </span>
                <span className="flex items-center gap-1.5">
                  <FiTruck className="h-3.5 w-3.5 text-blue-500" />
                  Fast Delivery
                </span>
              </div>

              <Link
                href="/products"
                className="mt-5 flex items-center justify-center gap-1.5 text-xs text-green-600 hover:text-green-700"
              >
                <FiArrowLeft className="h-3.5 w-3.5" />
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
