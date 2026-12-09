"use client"
import React, { useContext, useState } from "react";
import { Button } from "../ui/button";
import { Plus } from "lucide-react";

import { toast } from "sonner";
import { Spinner } from "../ui/spinner";
import { CartContext } from "@/context/CartContext";
import { AddToCartFromWishListContext } from '@/context/AddToCartFromWishList'

export default function AddToCartButton({productId}:{productId:string}) {
    const [isLoading, setIsLoading] = useState(false)
    const {getNumOfCartItems}=useContext(CartContext)!
      const {addThisProductToCartItems}=useContext(AddToCartFromWishListContext)!
    const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600";
    async function addToCart(id:string){
        setIsLoading(true)
        try {
            const response = await addThisProductToCartItems(id)
            console.log(response);
            if (response?.status === "success") {
    toast.success(response.message)
    getNumOfCartItems()
} else {
    toast.error(response?.message ?? "Please login to add This product to your cart")
}
        } catch (error) {
          console.log(error)
        }
        finally{
            setIsLoading(false)
        }
    }
  return (
    <>
      <Button
        type="button"
        onClick={()=>addToCart(productId)}
        className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white shadow-sm hover:bg-green-700 hover:text-white ${focusRing}`}
      >
        {isLoading?<Spinner/>:<Plus aria-hidden="true" className="size-5" />}
      </Button>
    </>
  );
}
