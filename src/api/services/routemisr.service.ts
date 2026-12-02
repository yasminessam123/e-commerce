import { Category, ProductType } from "../Types/product.type";


  //!  getAllProducts
  export async function getAllProducts(): Promise<ProductType[] | null> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products`,
        {
          cache: "force-cache",
        },
      );
      const data = await res.json();
      return data.data;
    } catch (err) {
      return null;
    }
  }
  //!   getAllCategories
  export async function getAllcategories(): Promise<Category[] | null> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories`,
        {
          cache: "force-cache",
        },
      );
      const data = await res.json();
      return data.data;
    } catch (err) {
      return null;
    }
  }
 
  //! Get Product Details
   export async function getProductDetails(id : string) {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products/${id}`,
      );
      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
  }

  //! Get All Brands
   export async function getBrands() {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
  }


  //! Get specific brand
  
  export async function getspecificBrand(id : string) {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      );
      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
  }

  export async function getProductsByBrand(
  brandId: string,
): Promise<ProductType[] | null> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`,
    );
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
  }


  //! Get All Categories
   export async function getCategories() {
    try {
      const res = await fetch(`https://ecommerce.routemisr.com/api/v1/categories`);
      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
  }

  //! Get Specific Category
  export async function getSpecificCategory(id: string) {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories/${id}`,
      );
      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
  }

//! Get All SubCategories Of Category 
export async function getSubcategoriesOfCategory(id: string) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/categories/${id}/subcategories`,
    );
      const data = await res.json();
      return data.data;
    } catch {
      return null;
    }
}

//! Get Products Of SubCategory Of Category 
export async function getProductsBySubcategory(subId: string) {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products?subcategory=${subId}`,
    );
    const json = await res.json();
    return json.data ?? null;
  } catch {
    return null;
  }
}

//! Get Product Reviews

export async function getProductReviews(productId: string) {
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}/reviews`);
  const data = await res.json();
  return data.data;
 
}

export async function getRelatedProducts(categoryId: string) {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/products?category=" + categoryId, { cache: "no-store" });
    const data = await res.json();
    return data.data;
  } catch (error) {
    return [];
  }
}


