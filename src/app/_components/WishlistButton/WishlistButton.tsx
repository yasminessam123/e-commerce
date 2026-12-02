"use client";

import { toast } from "sonner";
import { FiHeart } from "react-icons/fi";
import { addToWishlist } from "@/actions/wishlist.action";
import { WishlistContext } from "@/context/WishlistContext";
import { useContext} from "react";

export default function WishlistButton({productId} : {productId : string}) {
    const { setnumberOfWishlistItems } = useContext(WishlistContext);

    async function addtoWishlist(){
         const res = await addToWishlist(productId);
         console.log("wishlist res:", res);
             if (res?.status === "success") {
                toast.success(res.message, { position: "top-center", duration: 2000 });
                setnumberOfWishlistItems(res.data.length);
             } else {
                 toast.error(res?.message ?? "Something went wrong", { position: "top-center", duration: 2000 });
             }

     }
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        addtoWishlist();
      }}
      aria-label="Add to wishlist"
      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFFFFF01] text-gray-600 shadow-md hover:text-green-600 cursor-pointer"
    >
      <FiHeart className="h-3.5 w-4" />
    </button>
  );
}
