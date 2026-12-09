"use client"
import { getUserCart } from '@/actions/cart/getUserCart.actions';
import { UserCartInterface } from '@/types/cart/userCart.type';
import { useSession } from 'next-auth/react';
import React, { createContext, useEffect, useState } from 'react'


type CartContextType={
  numOfCartItems :number,
  getNumOfCartItems:()=>void
}
export const CartContext = createContext<CartContextType | null >(null)
export default function CartContextProvider({children}:{children:React.ReactNode}) {
  const [numOfCartItems, setNumOfCartItems] = useState(0);
  const {status} = useSession();
  async function getNumOfCartItems(){
        if (status !== "authenticated") {
            setNumOfCartItems(0)
            return
        }
        try {
            const response:UserCartInterface = await getUserCart()
            console.log(response.numOfCartItems)
            const noOfItemsInAllCarts = (response.data?.products ?? []).reduce((acc,product)=>acc + product.count,0 )
            setNumOfCartItems(noOfItemsInAllCarts)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{  
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getNumOfCartItems()
    },[status])
  return (
    <>
      <CartContext.Provider value={ {numOfCartItems,getNumOfCartItems} }>
        {children}
      </CartContext.Provider>
    </>
  )
}
