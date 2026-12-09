"use client"
import { addProductToCart } from '@/actions/cart/cart.actions'
import { clearUserCart } from '@/actions/cart/clearCart.actions'
import { removeProductFromCart } from '@/actions/cart/deleteProductFromCart.actions'
import { getUserCart } from '@/actions/cart/getUserCart.actions'
import { Product, UserCartInterface} from '@/types/cart/userCart.type'
import { createContext, useEffect, useState } from 'react'

type createdContextType={
    isInCart :Product[]|[],
    getCartItems:()=>void,
    clearAllCartItems:()=>void,
    addThisProductToCartItems:(id:string)=>Promise<UserCartInterface | undefined>,
    deleteThisProductFromCartItems:(id:string)=>void,
    thisProductInCart:(productId:string)=>boolean,
}

export const AddToCartFromWishListContext=createContext<createdContextType| null >(null)
export default function AddToCartFromWishListProvider({children}:{children:React.ReactNode}) {
    const [isInCart, setIsInCart] = useState<Product[]|[]>([])
    async function getCartItems(){
        try {
            const response = await getUserCart()
        setIsInCart(response.data?.products??[])
        } catch (error) {
            console.log(error)
            throw error
        }
    }
    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getCartItems()
    },[])
    async function addThisProductToCartItems(id:string){
        try {
            const response = await addProductToCart(id)
            setIsInCart(response.data?.products??[])
            return response
        } catch (error) {
            console.log(error)
        }
    }
    async function deleteThisProductFromCartItems(id:string){
        try {
            const response = await removeProductFromCart(id)
            setIsInCart(response.data?.products??[])
        } catch (error) {
        console.log(error)
        }
    }
    async function clearAllCartItems(){
        try {
            const response = await clearUserCart()
            setIsInCart(response.data?.products??[])
        } catch (error) {
            console.log(error)
        }
    }
    function thisProductInCart(productId:string){
        return isInCart.some((item)=>{
            const id = typeof item.product === "string" ? item.product : item.product?._id;
            return id === productId;
        })
    }
    return (
    <AddToCartFromWishListContext.Provider value={{isInCart,clearAllCartItems,getCartItems,addThisProductToCartItems,deleteThisProductFromCartItems,thisProductInCart}}>
        {children}
    </AddToCartFromWishListContext.Provider>
  )
}
