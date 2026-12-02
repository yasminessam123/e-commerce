
import { ProductType } from "@/api/Types/product.type";
import Image from "next/image";
import { FaRegStar, FaStar } from "react-icons/fa";
import { FiEye, FiPlus, FiRefreshCw } from "react-icons/fi";
import { PiStarHalfDuotone } from "react-icons/pi";
import AddButton from "./../AddButton/AddButton";
import WishlistButton from "./../WishlistButton/WishlistButton";
export default function Product({ product }: { product: ProductType }) {
  const rating = Math.round(product.ratingsAverage * 2) / 2;

  return (
    <>
      <div className="w-full max-w-68.75 overflow-hidden rounded-lg border border-gray-200 bg-white">
        {/* Image + action buttons */}
        <div className="relative h-60 w-full">
          <Image
            src={product.imageCover}
            alt={product.title}
            fill
            sizes="320px"
            className="object-contain p-6"
          />
          <div className="absolute right-3 top-3 flex flex-col gap-3">
            <WishlistButton  productId={product._id}/>
            <button
              aria-label="Compare"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF01] text-gray-600 shadow-md hover:text-green-600 cursor-pointer"
            >
              <FiRefreshCw className="h-3.5 w-4" />
            </button>
            <button
              aria-label="Quick view"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF01] text-gray-600 shadow-md hover:text-green-600 cursor-pointer"
            >
              <FiEye className="h-3.5 w-4" />
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <p className="text-sm font-medium leading-4 text-gray-500">
            {product.category.name}
          </p>

          <h3 className="mt-1 line-clamp-1 text-lg font-medium text-gray-800">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-yellow-400">
              {[1, 2, 3, 4, 5].map((n) =>
                n <= rating ? (
                  <FaStar key={n} className="h-4 w-4" />
                ) : n - 0.5 === rating ? (
                  <PiStarHalfDuotone key={n} className="h-4 w-4" />
                ) : (
                  <FaRegStar key={n} className="h-4 w-4" />
                ),
              )}
            </div>
            <span className="text-sm text-gray-500">
              {product.ratingsAverage} ({product.ratingsQuantity})
            </span>
          </div>

          {/* Price + add button */}
          <div className="mt-4 flex items-center justify-between">
            <p className="text-lg leading-7 font-bold text-gray-900">
              {product.priceAfterDiscount ? (
                <>
                  <span className="font-bold text-lg leading-7 text-[#16A34A] me-2">
                    {product.priceAfterDiscount} EGP
                  </span>
                  <span className="text-[#6A7282] text-sm font-medium leading-5 line-through">
                    {product.price} EGP
                  </span>
                </>
              ) : (
                `${product.price} EGP`
              )}
            </p>
            <AddButton
              id={product._id}
              classes={
                "flex h-10 w-10 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700"
              }
              word={<FiPlus className="h-6 w-6" />}
            />
          </div>
        </div>
      </div>
    </>
  );
}
