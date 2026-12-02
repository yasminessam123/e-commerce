import { getCategories } from '@/api/services/routemisr.service';
import Image from 'next/image';
import Link from 'next/link';
import { FiLayers } from 'react-icons/fi';

export default async function page() {



   const categories = await getCategories();





  return (
    <>
      {/* Header */}
      <section className="w-full bg-linear-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <nav className="mb-3 flex items-center gap-2 text-sm text-[#FFFFFFB2]">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="font-medium text-white">Categories</span>
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25 text-white shadow-lg">
              <FiLayers className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">All Categories</h1>
              <p className="mt-1 text-[16px] text-[#FFFFFFCC]">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <div className="mx-auto w-full max-w-7xl px-4 py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories?.map((category: any) => (
            <Link
              key={category._id}
              href={`/categories/${category._id}`}
              className="flex flex-col items-center rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="relative h-60 w-full overflow-hidden rounded-xl bg-gray-50">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 mb-6 text-center text-sm font-semibold text-gray-900">
                {category.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
   </>
  )
}
