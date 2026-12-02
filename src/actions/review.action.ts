"use server";

import { getMyToken } from "@/utilities";
import { revalidatePath } from "next/cache";

export async function createReview(
  productId: string,
  formValues: { review : string; rating: number }
) {
  const token = await getMyToken();
  if (!token) throw new Error("Please Login First");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${productId}/reviews`,
    {
      method: "POST",
      headers: {
        token: token as string,
        "content-type": "application/json",
      },
      body: JSON.stringify(formValues),
    }
  );

  const data = await res.json();
  revalidatePath(`/productdetails/${productId}`);
 
  return data;
}

export async function updateReview(
  reviewId: string,
  productId: string,
  formValues: { review : string; rating: number }
) {
 try{
    const token = await getMyToken();
  if (!token) throw new Error("Please Login First");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/reviews/${reviewId}`,
    {
      method: "PUT",
      headers: {
        token: token as string,
        "content-type": "application/json",
      },
      body: JSON.stringify(formValues),
    }
  );

  const data = await res.json();
  revalidatePath(`/productdetails/${productId}`);
  return data;
 }
 catch(err){
 return err
 }
}

export async function deleteReview(reviewId: string, productId: string) {
  const token = await getMyToken();
  if (!token) throw new Error("Please Login First");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/reviews/${reviewId}`,
    {
      method: "DELETE",
      headers: { token: token as string },
    }
  );

  revalidatePath(`/productdetails/${productId}`);

  if (res.ok) {
    return { status: "success" };
  }
  return { status: "error", message: "Delete failed" };
}
