import Link from "next/link";
import { LuPackageOpen } from "react-icons/lu";
import Product from "./../_components/Product/Product";
import { getAllProducts } from "@/api/services/routemisr.service";

export default async function page() {


  const products = await getAllProducts();

  return (
    <>
      {/* Header */}
      <section className="w-full bg-linear-to-br from-[#16A34A] via-[#22C55E] to-[#4ADE80]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          {/* Breadcrumb */}
          <nav className="mb-3 flex items-center gap-2 text-sm text-[#FFFFFFB2]">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-white">All Products</span>
          </nav>

          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/25 text-white shadow-lg">
              <LuPackageOpen className="h-6 w-6" />
            </div>

            <div>
              <h1 className="text-4xl font-bold text-white">All Products</h1>
              <p className="mt-1 text-[16px] text-[#FFFFFFCC]">
                Explore our complete product collection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All Products */}
      <div className="max-w-368 mx-auto px-4 md:px-12 py-6">
        <p className="text-sm font-medium leading-5 text-[#6A7282] mb-5">
          Showing 40 products
        </p>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {products?.map((product) => {
            return ( 
            <Link  href={`/productdetails/${product._id}`} key={product._id}>
               <Product key={product.id} product={product} />
            </Link>
            

            )
          })}
        </div>
      </div>
    </>
  );
}
