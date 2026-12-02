import { getBrands } from "@/api/services/routemisr.service";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaTags } from "react-icons/fa";

export default async function page() {


  const brands = await getBrands();

  return (
    <>
      {/* Header */}
      <section className="w-full bg-linear-to-br from-[#7C3AED] via-[#8B5CF6] to-[#C084FC]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          {/* Breadcrumb */}
          <nav className="mb-3 flex items-center gap-2 text-sm text-[#FFFFFFB2]">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-white">Brands</span>
          </nav>

          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25 text-white shadow-lg">
              <FaTags className="h-6 w-6" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-white">Top Brands</h1>
              <p className="mt-1 text-[16px] text-[#FFFFFFCC]">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All Brands */}
      <div className="mx-auto w-full max-w-7xl px-4 py-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-6">
          {brands?.map((brand: any) => (
            <Link
              key={brand._id}
              href={`/brands/${brand._id}`}
              className="flex flex-col items-center rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
            >
              {/* Logo box */}
              <div className="flex aspect-square w-full items-center justify-center rounded-lg bg-gray-50 p-3">
                <div className="relative h-3/5 w-full bg-white">
                  <Image
                    src={brand.image}
                    alt={brand.name}
                    fill
                    sizes="(min-width: 1280px) 160px, (min-width: 640px) 15vw, 45vw"
                    className="object-contain p-2"
                  />
                </div>
              </div>

              <p className="mt-3 text-center text-xs font-medium text-gray-800">
                {brand.name}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
