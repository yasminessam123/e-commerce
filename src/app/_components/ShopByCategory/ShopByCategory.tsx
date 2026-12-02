import { getAllcategories } from '@/api/services/routemisr.service';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import Image from "next/image";
export default async function ShopByCategory() {



 const categories = await getAllcategories();



  return (
 <div className= "max-w-7xl mx-auto w-full py-6">

   <header className="mb-12 flex items-center justify-between w-full">
      <h2 className="border-l-4 border-green-600 pl-3 text-2xl font-bold text-gray-900">
        Shop By <span className="text-green-600">Category</span>
      </h2>

      <Link
        href="/categories"
        className="flex items-center gap-2 text-sm font-medium text-green-600 transition-colors hover:text-green-700"
      >
        View All Categories
        <FiArrowRight className="h-4 w-4" />
      </Link>
   </header>

   {/* All Categories */}

  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {categories?.map((category) => (
          <Link
            key={category._id}
            href={`/categories/${category.slug}`}
            className="flex flex-col items-center gap-3 rounded-lg border border-gray-100 bg-white px-4 py-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="relative h-12 w-12 overflow-hidden rounded-full">
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>

            <p className="text-center text-sm font-medium text-gray-800">
              {category.name}
            </p>
          </Link>
        ))}
      </div>

 </div>
  )
}
