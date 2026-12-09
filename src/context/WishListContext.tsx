"use client"
import React, { createContext, useEffect, useState } from 'react'
import { useSession } from 'next-auth/react';
import { getLoggedUserWishlist } from '@/actions/wish list/getItemsFromWishList.actions';
import { WishListInterface } from './../types/wish list/wishList.types';

type WishListType ={
    numOfWishList:number,
    getNumOfItemsInWishList:()=>void
}

export const WishListContext = createContext<WishListType | null >(null)
export default function WishListContextProvider({children}:{children:React.ReactNode}) {
    const [numOfWishList, setnNumOfWishList] = useState(0)
    const {status} = useSession();
    async function getNumOfItemsInWishList(){
        try {
            const response :WishListInterface = await getLoggedUserWishlist()
            console.log(response.count)
            setnNumOfWishList(response.count)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        getNumOfItemsInWishList()
    },[status])
  return (
    <>
      <WishListContext.Provider value={{numOfWishList,getNumOfItemsInWishList}}>
        {children}
      </WishListContext.Provider>
    </>
  )
}
