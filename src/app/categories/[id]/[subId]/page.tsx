import Link from "next/link";
import { notFound } from "next/navigation";
import { FaFilter, FaFolderOpen, FaBoxOpen } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import Product from "@/app/_components/Product/Product";
import {
  getSubcategoriesOfCategory,
  getProductsBySubcategory,
} from "@/api/services/routemisr.service";

export default async function page(props: {
  params: Promise<{ id: string; subId: string }>;
}) {
  const { id, subId } = await props.params;

  const [subcategories, products] = await Promise.all([
    getSubcategoriesOfCategory(id),
    getProductsBySubcategory(subId),
  ]);
  
  const subcategory = subcategories?.find((s: any) => s._id === subId);
  if (!subcategory) notFound();

  const count = products?.length ?? 0;

  return (
    <>
      {/* Header */}
      <section className="w-full bg-linear-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          {/* Breadcrumb */}
          <nav className="mb-3 flex flex-wrap items-center gap-2 text-sm text-[#FFFFFFB2]">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-white">
              Categories
            </Link>
            <span>/</span>
            <span className="font-medium text-white">{subcategory.name}</span>
          </nav>

          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/25 text-white shadow-lg">
              <FaFolderOpen className="h-7 w-7" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                {subcategory.name}
              </h1>
              <p className="mt-1 text-[16px] text-[#FFFFFFCC]">
                Browse {subcategory.name} products
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Active filters */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-2 text-sm text-gray-700">
            <FaFilter className="h-4 w-4" />
            Active Filters:
          </span>

          <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1.5 text-sm font-medium text-green-700">
            <FaFolderOpen className="h-3.5 w-3.5" />
            {subcategory.name}
            <Link
              href={`/categories/${id}`}
              aria-label="Remove filter"
              className="hover:text-green-900"
            >
              <FiX className="h-4 w-4" />
            </Link>
          </span>

          <Link
            href={`/categories/${id}`}
            className="text-sm text-gray-600 underline hover:text-gray-900"
          >
            Clear all
          </Link>
        </div>

        {/* Count */}
        <p className="mb-6 mt-6 text-sm font-medium text-[#6A7282]">
          Showing {count} products
        </p>

        {/* Products or empty state */}
        {count > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products?.map((product: any) => (
             <Link href={`/productdetails/${product.id}`} key={product.id}>
               <Product key={product.id} product={product} />
             </Link>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center px-4 py-16 text-center sm:py-24">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <FaBoxOpen className="h-9 w-9" />
            </div>

            <h3 className="mt-6 text-lg font-bold text-gray-900">
              No Products Found
            </h3>
            <p className="mt-2 text-gray-500">
              No products match your current filters.
            </p>

            <Link
              href="/products"
              className="mt-6 rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              View All Products
            </Link>
          </div>
        )}
      </div>
    </>
  );
}