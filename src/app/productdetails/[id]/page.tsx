import Image from "next/image";
import Link from "next/link";
import {
  FiHome,
  FiChevronRight,
  FiMinus,
  FiPlus,
  FiShoppingCart,
  FiZap,
  FiHeart,
  FiShare2,
  FiTruck,
  FiRotateCcw,
  FiShield,
  FiPackage,
  FiStar,
  FiCheck,
} from "react-icons/fi";
import { FaStar, FaRegStar, FaStarHalfAlt } from "react-icons/fa";
import {
  getProductDetails,
  getProductReviews,
  getRelatedProducts,
} from "@/api/services/routemisr.service";
import AddButton from "@/app/_components/AddButton/AddButton";
import ProductTabs from "@/app/_components/ProductTabs/ProductTabs";
import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOptions";
import Product from "@/app/_components/Product/Product";

const perks = [
  { icon: FiTruck, title: "Free Delivery", text: "Orders over 550" },
  { icon: FiRotateCcw, title: "30 Days Return", text: "Money back" },
  { icon: FiShield, title: "Secure Payment", text: "100% Protected" },
];

const keyFeatures = [
  "Premium Quality Product",
  "100% Authentic Guarantee",
  "Fast & Secure Packaging",
  "Quality Tested",
];

export default async function page(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;

  const myProduct = await getProductDetails(id);
  const related = await getRelatedProducts(myProduct.category._id);
  const relatedProducts = related
    .filter(function (p: any) {
      return p._id !== myProduct._id;
    })
    .slice(0, 8);
  const reviews = await getProductReviews(id);
  const session = await getServerSession(authOptions);

  if (!myProduct) return null;

  const images: string[] = [myProduct.imageCover, ...myProduct.images];
  const unitPrice = myProduct.priceAfterDiscount ?? myProduct.price;
  const rating = Math.round(myProduct.ratingsAverage * 2) / 2;
  const subcategory = myProduct.subcategory?.[0]?.name;
  const detailsContent = (
    <>
      <h2 className="text-sm font-semibold text-gray-900">
        About this Product
      </h2>
      <p className="mt-2 text-sm text-gray-600">{myProduct.description}</p>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-gray-50 p-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-900">
            Product Information
          </h3>
          <dl className="space-y-2.5 text-xs">
            {[
              ["Category", myProduct.category.name],
              ["Subcategory", subcategory ?? "-"],
              ["Brand", myProduct.brand?.name ?? "-"],
              ["Items Sold", `${myProduct.sold}+ sold`],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="text-gray-500">{label}</dt>
                <dd className="text-right font-medium text-gray-900">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rounded-lg bg-gray-50 p-4">
          <h3 className="mb-3 text-sm font-semibold text-gray-900">
            Key Features
          </h3>
          <ul className="space-y-2.5 text-xs text-gray-600">
            {keyFeatures.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <FiCheck className="h-3.5 w-3.5 text-green-600" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-4">
      {/* Breadcrumb */}
      <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-500">
        <Link
          href="/"
          className="flex items-center gap-1.5 hover:text-green-600"
        >
          <FiHome className="h-3 w-3" />
          Home
        </Link>
        <FiChevronRight className="h-3 w-3" />
        <Link
          href={`/categories/${myProduct.category.slug}`}
          className="hover:text-green-600"
        >
          {myProduct.category.name}
        </Link>
        {subcategory && (
          <>
            <FiChevronRight className="h-3 w-3" />
            <span>{subcategory}</span>
          </>
        )}
        <FiChevronRight className="h-3 w-3" />
        <span className="font-medium text-gray-900">{myProduct.title}</span>
      </nav>

      {/* Top section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Gallery */}
        <div className="h-fit rounded-xl border border-gray-100 bg-white p-4 shadow-sm lg:col-span-1">
          <div className="relative mx-auto aspect-3/4 w-full max-w-sm overflow-hidden bg-gray-50">
            <Image
              src={images[0]}
              alt={myProduct.title}
              fill
              priority
              sizes="(min-width: 1024px) 400px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {images.map((src, i) => (
              <div
                key={src}
                className={`relative aspect-3/4 w-[calc(25%-6px)] shrink-0 overflow-hidden rounded bg-gray-50 sm:aspect-auto sm:h-16 sm:w-14 ${
                  i === 0
                    ? "border-2 border-gray-600"
                    : "border border-gray-200"
                }`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 56px, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:col-span-2">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-medium text-green-700">
              {myProduct.category.name}
            </span>
            {myProduct.brand && (
              <span className="rounded-full bg-gray-100 px-3 py-1 text-[11px] font-medium text-gray-600">
                {myProduct.brand.name}
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
            {myProduct.title}
          </h1>

          {/* Rating */}
          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center gap-0.5 text-yellow-400">
              {[1, 2, 3, 4, 5].map((n) =>
                n <= rating ? (
                  <FaStar key={n} className="h-3.5 w-3.5" />
                ) : n - 0.5 === rating ? (
                  <FaStarHalfAlt key={n} className="h-3.5 w-3.5" />
                ) : (
                  <FaRegStar key={n} className="h-3.5 w-3.5" />
                ),
              )}
            </div>
            <span className="text-xs text-gray-500">
              {myProduct.ratingsAverage} ({myProduct.ratingsQuantity} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="mt-4 flex items-baseline gap-3">
            <p className="text-2xl font-bold text-gray-900">{unitPrice} EGP</p>
            {myProduct.priceAfterDiscount && (
              <p className="text-sm text-gray-400 line-through">
                {myProduct.price} EGP
              </p>
            )}
          </div>

          {/* Stock */}
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            In Stock
          </span>

          <hr className="my-4 border-gray-100" />

          <p className="text-sm text-gray-600">{myProduct.description}</p>

          {/* Quantity */}
          <div className="mt-5">
            <p className="mb-2 text-xs text-gray-600">Quantity</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center rounded-lg border border-gray-200">
                <button
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-green-600"
                >
                  <FiMinus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-medium text-gray-900">
                  1
                </span>
                <button
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center text-gray-500 hover:text-green-600"
                >
                  <FiPlus className="h-4 w-4" />
                </button>
              </div>
              <span className="text-xs text-gray-500">
                {myProduct.quantity} available
              </span>
            </div>
          </div>

          {/* Total */}
          <div className="mt-5 flex items-center justify-between rounded-lg bg-gray-50 px-4 py-4">
            <span className="text-sm text-gray-600">Total Price:</span>
            <span className="text-xl font-bold text-green-600 sm:text-2xl">
              {unitPrice.toFixed(2)} EGP
            </span>
          </div>

          {/* Buttons */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <AddButton
              id={id}
              classes={
                "flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 text-sm font-medium text-white shadow-md shadow-green-200 transition-colors hover:bg-green-700"
              }
              word={
                <>
                  <FiShoppingCart className="h-4 w-4" />
                  Add to Cart
                </>
              }
            />
            <button className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 text-sm font-medium text-white transition-colors hover:bg-slate-800">
              <FiZap className="h-4 w-4" />
              Buy Now
            </button>
          </div>

          <div className="mt-3 flex gap-3">
            <button className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 text-sm text-gray-700 transition-colors hover:border-green-500 hover:text-green-600">
              <FiHeart className="h-4 w-4" />
              Add to Wishlist
            </button>
            <button
              aria-label="Share"
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition-colors hover:border-green-500 hover:text-green-600"
            >
              <FiShare2 className="h-4 w-4" />
            </button>
          </div>

          {/* Perks */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:grid-cols-3">
            {perks.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-gray-900">{title}</p>
                  <p className="text-[11px] text-gray-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProductTabs
        details={detailsContent}
        reviews={reviews}
        reviewsCount={myProduct.ratingsQuantity}
        productId={id}
        currentUserId={session?.id}
      />

<section className="mt-10">
  <h2 className="text-lg font-bold border-l-4 border-green-600 pl-2 mb-4">
    You May Also Like
  </h2>
  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
    {relatedProducts.map(function (p: any) {
      return (
        <Link key={p._id} href={"/productdetails/" + p._id}>
          <Product product={p} />
        </Link>
      );
    })}
  </div>
</section>
    </div>
  );
}
