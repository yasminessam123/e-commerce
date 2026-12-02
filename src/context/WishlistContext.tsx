"use client";

import { createContext, useEffect, useState, ReactNode } from "react";
import { getWishlist } from "@/actions/wishlist.action";

export const WishlistContext = createContext({numberOfWishlistItems : 0  , setnumberOfWishlistItems(num : number){}});

export default function WishlistContextProvider({ children }: { children: ReactNode }) {
  const [numberOfWishlistItems, setnumberOfWishlistItems] = useState(0);


  async function getUserWishlist(){
    try{
        const res = await getWishlist();
      if (res) {
        setnumberOfWishlistItems(res.length);
      }
    }
    catch (err : unknown) {
      if(err instanceof Error){
           console.log(err.message);
      }
  } }

  useEffect(() => {
    getUserWishlist();
  }, []);

  return (
    <WishlistContext.Provider value={{ numberOfWishlistItems, setnumberOfWishlistItems }}>
      {children}
    </WishlistContext.Provider>
  );


}