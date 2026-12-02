import Link from "next/link";
import Product from "../Product/Product";
import { getAllProducts } from "@/api/services/routemisr.service";

export default async function FeaturedProducts() {
  const products = await getAllProducts();

  return (
    <div className="max-w-7xl mx-auto w-full py-6">
      <header className="mb-12 flex items-center justify-between w-full">
        <h2 className="border-l-4 border-green-600 pl-3 text-2xl font-bold text-gray-900">
          Featured <span className="text-green-600">Products</span>
        </h2>
      </header>

      {/* All Products */}
      <div className="max-w-368 mx-auto px-12 py-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-1 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5">
          {products?.map((product) => {
            return (
              <Link href={`/productdetails/${product.id}`} key={product.id}>
                <Product product={product} />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
