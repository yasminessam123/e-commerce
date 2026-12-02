"use client";

import { addToCart } from "@/actions/cart.action";
import { useContext } from "react";
import { toast } from "sonner";
import { CartContext } from "@/context/CartContext";

export default function AddButton({
  classes,
  word,
  id,
}: {
  classes: string;
  word: string | React.ReactNode;
  id: string;
}) {
   const { numberOfCartItems, setnumberOfItems } = useContext(CartContext);

  async function AddProduct() {
    const res = await addToCart(id);
    if (res.status === "success") {
       setnumberOfItems(numberOfCartItems + 1)
      toast.success(res.message);
    } else {
      toast.error(res?.message);
    }
  }

  return (
    <>
      <button
        onClick={(e) => {
          e.preventDefault();
          AddProduct();
        }}
        aria-label="Add to cart"
        className={classes}
      >
        {word}
      </button>
    </>
  );
}
