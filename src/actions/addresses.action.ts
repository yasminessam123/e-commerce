"use server";
import { getMyToken } from "@/utilities";
import { revalidatePath } from "next/cache";


export type Address = {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
};

export type AddressInput = {
  name: string;
  details: string;
  phone: string;
  city: string;
};

export async function getAddresses(): Promise<Address[] | null> {
  try {
    const token = await getMyToken();

    if (!token) {
      throw new Error("Please Login First");
    }
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`, {
      headers: { token },
    });

    const data = await res.json();
    return data.data ?? [];
  } catch (err) {
    return null;
  }
}

export async function addAddress(data: AddressInput) {
  try {
   const token = await getMyToken();
  
    if (!token) {
      throw new Error("Please Login First");
    }
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`, {
      method: "POST",
      headers: { token, "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const json  = await res.json();
    if (!res.ok) return { ok: false, message: json .message ?? "Failed to add address" };

    revalidatePath("/profile/addresses");
    return { ok: true, message: "Address added" };
  } catch {
    return { ok: false, message: "Something went wrong" };
  }
}

export async function deleteAddress(id: string) {
  try {
    
   const token = await getMyToken();
  
    if (!token) {
      throw new Error("Please Login First");
    }
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses/${id}`, {
      method: "DELETE",
      headers: { token },
    });
    if (!res.ok) return { ok: false, message: "Failed to delete address" };

    revalidatePath("/profile/addresses");
    return { ok: true, message: "Address deleted" };
  } catch {
    return { ok: false, message: "Something went wrong" };
  }
}
