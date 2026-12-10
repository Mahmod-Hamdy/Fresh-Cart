"use client"
import React, { useContext, useState } from "react";
import { Button } from '../ui/button'
import { ShoppingCart } from 'lucide-react'
import { CartContext } from "@/context/CartContext";
import { toast } from "sonner";
import { removeProductFromCart } from "@/actions/cart/deleteProductFromCart.actions";
import { Spinner } from "../ui/spinner";
import { AddToCartFromWishListContext } from '@/context/AddToCartFromWishList'
import { updateProductCartForUser } from "@/actions/cart/updateUserCart.actions";

export default function AddToCartBtn({productId,count=1}:{productId:string,count?:number}) {
    const [isLoading, setIsLoading] = useState(false)
    const {getNumOfCartItems}=useContext(CartContext)!
    const {addThisProductToCartItems}=useContext(AddToCartFromWishListContext)!
    async function addMyProductToCart(id:string){
    try {
        setIsLoading(true)
        const response = await addThisProductToCartItems(id)
        // POST adds only 1 item, so set the cart count to (count before adding + chosen quantity).
        if (response && count > 1) {
            const cartItem = response.data?.products?.find((item) => {
                const itemId = typeof item.product === "string" ? item.product : item.product?._id
                return itemId === id
            })
            if (cartItem) {
                await updateProductCartForUser(id, cartItem.count - 1 + count)
            }
        }
    //     toast.success(response?.message)
    //     getNumOfCartItems()
    // } catch (error : unknown) {
    //     if (error instanceof Error) {
    //     toast.error(error.message)
    // } else {
    //     toast.error("Something went wrong")
    // }
     if (response?.status === "success"){
            toast.success(response.message)
            getNumOfCartItems()
        }else {
            toast.error(response?.message ?? "Please login to add This product to your cart")
        }
    } catch (error) {
        console.log(error)
        }
        
        finally{
            setIsLoading(false)
        }
}
    async function deleteThisProductFromMyCart(id:string){
    try {
        setIsLoading(true)
        const response =await removeProductFromCart(id)
        toast.success(response.message)
        getNumOfCartItems()
    } catch (error : unknown) {
        if (error instanceof Error) {
        toast.error(error.message)
    } else {
        toast.error("Something went wrong")
    }
        }
        finally{
            setIsLoading(false)
        }
    }
    return (
        <>
            <Button
            onClick={()=>addMyProductToCart(productId)}
            type="button"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-5 font-medium text-white shadow-lg shadow-green-600/25 transition hover:bg-green-700 active:scale-[0.98] hover:text-white"
            >
                {isLoading===true?<Spinner/>:
                <>
                <ShoppingCart className="size-5" />
                Add to Cart
            </>
            }
            </Button>
        </>
    )
}
