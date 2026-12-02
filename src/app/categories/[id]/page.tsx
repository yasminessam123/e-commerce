import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import { FaFolderOpen } from "react-icons/fa";
import {
  getSpecificCategory,
  getSubcategoriesOfCategory,
} from "@/api/services/routemisr.service";

export default async function page(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;

  const [category, subcategories] = await Promise.all([
    getSpecificCategory(id),
    getSubcategoriesOfCategory(id),
  ]);

  if (!category) notFound();

  const count = subcategories?.length ?? 0;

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
            <span className="font-medium text-white">{category.name}</span>
          </nav>

          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/25 shadow-lg">
              <div className="relative h-11 w-11 overflow-hidden rounded bg-white">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                {category.name}
              </h1>
              <p className="mt-1 text-[16px] text-[#FFFFFFCC]">
                Choose a subcategory to browse products
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-8">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-green-600"
        >
          <FiArrowLeft className="h-4 w-4" />
          Back to Categories
        </Link>

        <h2 className="mb-6 mt-6 text-xl font-semibold text-gray-900">
          {count} Subcategories in {category.name}
        </h2>

        {count > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {subcategories?.map((sub: any) => (
              <Link href = {`/categories/${id}/${sub._id}`}  key={sub._id}>
             <div              
                className="flex min-h-50 flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm"
              >
                <span className="flex h-17.5 w-17.5 items-center justify-center rounded-xl bg-green-50 text-green-600">
                  <FaFolderOpen className="h-7 w-7" />
                </span>

                <h3 className="mt-6 text-lg font-semibold text-gray-900">
                  {sub.name}
                </h3>
              </div>
              </Link>

            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-gray-500">
            No subcategories found for this category.
          </p>
        )}
      </div>
    </>
  );
}
