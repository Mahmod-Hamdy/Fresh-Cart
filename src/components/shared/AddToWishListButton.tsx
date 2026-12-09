"use client"
import { Heart } from "lucide-react";
import  { useContext, useState } from "react";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { addProductToWishList } from "@/actions/wish list/wishList.actions";
import { Spinner } from "../ui/spinner";
import { WishListContext } from "@/context/WishListContext";
import { removeProductFromWishlist } from "@/actions/wish list/removeItemFromWishList";

export default function AddToWishList({productId}:{productId:string}) {
    const [loading, setIsLoading] = useState(false)
    const{getNumOfItemsInWishList} = useContext(WishListContext)!
    const [isWishListed, setIsWishListed] = useState(false)
    const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600";
    async function addMyProductToWishList(id:string){
        setIsLoading(true)
        try {
            const response = await addProductToWishList(id)
            toast.success(response.message);
            setIsWishListed(true)
            getNumOfItemsInWishList()
        } catch (error) {
            console.log(error)
            toast.error("Please login to add This product to your wish list")
        }finally{
            setIsLoading(false)
        }
    }
    async function removeMyProductFromWishlist(id:string){
        setIsLoading(true)
        try {
            const response=await removeProductFromWishlist(id)
            toast.success(response.message);
            setIsWishListed(false)
            getNumOfItemsInWishList()
        } catch (error) {
            console.log(error)
        }finally{
            setIsLoading(false)
        }
    }
    return (
        <Button
        key="Add to wishlist"
        type="button"
        onClick={()=>isWishListed?removeMyProductFromWishlist(productId):addMyProductToWishList(productId)}
        aria-label={isWishListed ? "Remove from wishlist" : "Add to wishlist"}
        title={isWishListed ? "Remove from wishlist" : "Add to wishlist"}
        disabled={loading}
        className={`flex size-8 items-center justify-center rounded-full border cursor-pointer border-gray-200 bg-white text-gray-600 shadow-sm hover:text-green-600 ${focusRing}`}
        >
            {loading===true?<Spinner/>:<Heart aria-hidden="true"  className={`size-4 ${isWishListed ? "fill-red-500 text-red-500" : ""}`}/>}
        </Button>
    );
}
