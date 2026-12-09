"use client"
import { Heart } from "lucide-react";
import React, { useContext, useState } from "react";
import { Button } from "../ui/button";
import { WishListContext } from "@/context/WishListContext";
import { addProductToWishList } from "@/actions/wish list/wishList.actions";
import { Spinner } from "../ui/spinner";
import { toast } from "sonner";
import { removeProductFromWishlist } from "@/actions/wish list/removeItemFromWishList";

export default function AddToWishList({productId}:{productId:string}) {
    const [loading, setIsLoading] = useState(false)
    const [isInWishList, setIsInWishList] = useState(false)
    const{getNumOfItemsInWishList} = useContext(WishListContext)!

    async function addThisProductToWishList(id:string){
        try {
            setIsLoading(true)
            const response = await addProductToWishList(id)
            getNumOfItemsInWishList()
            setIsInWishList(true)
        } catch (error) {
            console.log(error)
            toast.error("Please login to add This product to your wish list")
        }finally{
            setIsLoading(false)
        }
    }
    async function removeThisProductFromWishList(id:string){
        try {
            setIsLoading(true)
            const response = await removeProductFromWishlist(id)
            getNumOfItemsInWishList()
            setIsInWishList(false)
        } catch (error) {
            console.log(error)
            toast.error("Please login to add This product to your wish list")
        }finally{
            setIsLoading(false)
        }
    }
  return (
    <>
      <Button
      onClick={()=>isInWishList?removeThisProductFromWishList(productId):addThisProductToWishList(productId)}
        type="button"
        disabled={loading}
        className={
  isInWishList
    ? "flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-red-300 px-4 py-5 font-medium text-red-600 bg-red-100 transition hover:bg-red-100 hover:text-red-700 hover:border-red-300"
    : "flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-gray-200 px-4 py-5 font-medium text-gray-700 transition hover:border-green-300 hover:text-green-600"
}
      >
        {loading===true?<Spinner/>:isInWishList===true?<>
        <Heart className="size-5 fill-red-600 text-red-600" />
        In Wishlist
        </>:<>
        <Heart className="size-5" />
        Add to Wishlist
        </>}
      </Button>
    </>
  );
}
