"use server";
import { WishlistProduct } from "@/api/Types/wishlist.type";
import { getMyToken } from "@/utilities";

export async function getWishlist(): Promise<WishlistProduct[] | null> {
  try {
    const token = await getMyToken();
    if (!token) {
      throw new Error("Please Login First");
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
      headers: { token: token as string },
    });

    const data = await res.json();
    return data.data;
  } catch (err) {
    return null;
  }
}

export async function removeFromWishlist(productId: string) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Please Login First");
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
    {
      method: "DELETE",
      headers: { token: token as string },
    },
  );

  const data = await res.json();
  return data;
}

export async function addToWishlist(productId: string) {
  try {
    const token = await getMyToken();
    if (!token) {
      throw new Error("Please Login First");
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
      method: "POST",
      body: JSON.stringify({ productId }),
      headers: {
        token: token as string,
        "content-type": "application/json",
      },
    });

    const data = await res.json();
    return data;
  } catch (err) {
    return null;
  }
}
