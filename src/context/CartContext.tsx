"use client";
import { createContext, ReactNode, useEffect, useState } from "react";
import { getLoggedUserCart } from "@/actions/cart.action";
import { CartProduct } from "@/api/Types/product.type";

export const CartContext = createContext({numberOfCartItems : 0 , setnumberOfItems(num : number){} });

export default function CartContextProvider({ children } : {children : ReactNode}) {
  const [numberOfCartItems, setnumberOfItems] = useState(0);

  
  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      let sum = 0;
      res.data.products.forEach((product : CartProduct) => {
        sum += product.count;
      });
      setnumberOfItems(sum);
    } catch (err : unknown) {
      if(err instanceof Error){
           console.log(err.message);
      }
     
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return <CartContext.Provider value={{numberOfCartItems, setnumberOfItems}}>{children}</CartContext.Provider>;
}
