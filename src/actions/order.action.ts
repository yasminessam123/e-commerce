"use server";
import { getServerSession } from "next-auth";
import { Order } from "@/api/Types/order.type";
import { authOptions } from '@/next-auth/authOptions';

export async function getUserOrders(): Promise<Order[] | null> {
  try {
    
    const session = await getServerSession(authOptions);
    const userId = session?.id;
    if (!userId) throw new Error("Please Login First");

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`);

    return await res.json();
  } catch (err) {
    return null;
  }
}