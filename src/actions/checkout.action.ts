"use server"
import { getMyToken } from "@/utilities"
import {CheckoutSchemaType } from '@/Schemas/checkout.schema';

export async function onlinePayment(productId : string , url : string = process.env.NEXTAUTH_URL! ,formValues : CheckoutSchemaType){
    const token = await getMyToken();
    if(!token){
        throw new Error("Please Login First")
    }
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${productId}?url=${url}` , {
        method : "POST",
        headers : {
            token : token ,
            "content-type" : "application/json",
        },
        body : JSON.stringify({shippingAddress : formValues })
    })

    const data = await res.json();
    return data;
}


export async function cashPayment(cartId: string, formValues: CheckoutSchemaType) {
  const token = await getMyToken();
  if (!token) {
    throw new Error("Please Login First");
  }
  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
    method: "POST",
    headers: {
      token: token,
      "content-type": "application/json",
    },
    body: JSON.stringify({ shippingAddress: formValues }),
  });
  return await res.json();
}