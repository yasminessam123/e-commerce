"use client"

import { addToCart } from '@/actions/cart.action';
import { removeFromWishlist } from '@/actions/wishlist.action';
import { toast } from 'sonner';
import { useRouter } from "next/navigation";
import { FiShoppingCart , FiTrash2 } from 'react-icons/fi';
import { WishlistContext } from "@/context/WishlistContext";
import { CartContext } from "@/context/CartContext";
import { useContext} from "react";

export default function WishlistActions({productId} : {productId : string}) {
      const router = useRouter();
      const { setnumberOfWishlistItems } = useContext(WishlistContext);
      const { setnumberOfItems } = useContext(CartContext);



    async function handleAddToCart() {
    const res = await addToCart(productId);
    if (res?.status === "success") {
       setnumberOfItems(res.numOfCartItems);
      toast.success(res.message, { position: "top-center", duration: 2000 });
    } else {
      toast.error(res?.message ?? "Something went wrong", { position: "top-center", duration: 2000 });
    }
  }

   async function handleRemove() {
    const res = await removeFromWishlist(productId);
    if (res?.status === "success") {
      setnumberOfWishlistItems(res.data.length);
      toast.success(res.message, { position: "top-center", duration: 2000 });
      router.refresh();
    } else {
      toast.error(res?.message ?? "Something went wrong", { position: "top-center", duration: 2000 });
    }
  }
  return (
   <>
     <button
        onClick={handleAddToCart}
        className="flex h-10 flex-1 items-center cursor-pointer justify-center gap-2 rounded-lg bg-green-600 px-4 text-xs font-medium text-white transition-colors hover:bg-green-700 md:h-9 md:flex-none"
      >
        <FiShoppingCart className="h-3.5 w-3.5" />
        Add to Cart
      </button>
      <button
        onClick={handleRemove}
        aria-label="Remove from wishlist"
        className="flex h-10 w-10 items-center cursor-pointer justify-center rounded-lg border border-gray-200 text-gray-400 transition-colors hover:border-red-200 hover:text-red-500 md:h-9 md:w-9"
      >
        <FiTrash2 className="h-4 w-4" />
      </button>
    
   </>
  )
}
