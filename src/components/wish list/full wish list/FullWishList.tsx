"use client"
import Link from 'next/link'
import Image from 'next/image'
import { Check, ShoppingCart, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

import { ItemDataInterface } from '@/types/wish list/wishList.types'
import { removeProductFromWishlist } from '@/actions/wish list/removeItemFromWishList'
import React, { useContext, useState } from 'react'
import { getLoggedUserWishlist } from '@/actions/wish list/getItemsFromWishList.actions'
import { Spinner } from '@/components/ui/spinner'
import { WishListContext } from '@/context/WishListContext'
import { CartContext } from '@/context/CartContext'
import { toast } from 'sonner'
import { AddToCartFromWishListContext } from '@/context/AddToCartFromWishList'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'

const formatPrice = (value: number) => `${value.toLocaleString('en-US')} EGP`

export default function FullWishList({product,setWishListItems}:{product:ItemDataInterface,setWishListItems:(product:ItemDataInterface[])=>void}) {
  const [loadingForCartBtn, setLoadingForCartBtn] = useState(false);
  const [loadingForDeleteBtn, setLoadingForDeleteBtn] = useState(false);
  const {getNumOfItemsInWishList}=useContext(WishListContext)!
  const {getNumOfCartItems}=useContext(CartContext)!
  const {addThisProductToCartItems,thisProductInCart}=useContext(AddToCartFromWishListContext)!
  async function removeItemFromWishList(id:string){
      setLoadingForDeleteBtn(true)
      try {
        const response = await removeProductFromWishlist(id)
        const newWishListData = await getLoggedUserWishlist()
        console.log(response)
        setWishListItems(newWishListData.data)
        setLoadingForDeleteBtn(false)
        getNumOfItemsInWishList()
      } catch (error) {
        console.log(error)
      }finally{
        setLoadingForDeleteBtn(false)
      }
    }
    async function addProductToCartItems(id:string){
      setLoadingForCartBtn(true)
      try {
        const response = await addThisProductToCartItems(id)
        console.log(response)
        toast.success(response?.message)
        getNumOfCartItems()
        setLoadingForCartBtn(false)
      } catch (error) {
        console.log(error)
      }finally{
        setLoadingForCartBtn(false)
      }
    }
  return (
          <li className="flex flex-col gap-4 p-4 sm:p-5 md:grid md:grid-cols-12 md:items-center md:gap-4 md:px-6">
            {/* Product */}
            <div className="flex min-w-0 items-center gap-4 md:col-span-5">
              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50">
                <Image
                  src={product.imageCover}
                  alt={product.title}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <Link
                  href={`/products/${product._id}`}
                  className={`block truncate rounded font-semibold text-gray-900 transition-colors hover:text-green-600 ${focusRing}`}
                >
                  {product.title}
                </Link>
                <p className="mt-1 text-sm text-gray-400">{product.category.name}</p>
              </div>
            </div>
            {/* Price + Status (side by side on mobile) */}
            <div className="flex items-center justify-between gap-3 md:contents">
              <p className="font-semibold text-gray-900 md:col-span-2 md:text-center">
                {product.priceAfterDiscount?
                <>
                <span className="flex flex-col">
                  <span className="mr-2 text-sm font-normal text-gray-400 md:hidden">Price:</span>
                  {formatPrice(product.priceAfterDiscount)}
                  <span className="text-sm font-simibold text-gray-400 line-through">{formatPrice(product.price)}</span>
                </span>
                </>
                :
                <>
                <span className="mr-2 text-sm font-normal text-gray-400 md:hidden">Price:</span>
                {formatPrice(product.price)}
                </>}
              </p>
              <div className="md:col-span-2 md:flex md:justify-center">
                {thisProductInCart(product._id)?(<>
                <span className="inline-flex items-center gap-2.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                  {/* <span className="size-1.5 rounded-full bg-green-500" aria-hidden="true" /> */}
                  <ShoppingCart size={15}/>
                  In Cart
                </span>
                </>):(<>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                  <span className="size-1.5 rounded-full bg-green-500" aria-hidden="true" />
                  In Stock
                </span>
                </>)}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 border-t border-gray-100 pt-4 md:col-span-3 md:justify-center md:border-0 md:pt-0">
              {/* Visual only: add-to-cart needs client-side logic outside this file */}
              {thisProductInCart(product._id)?(<>
              <Link href="/cart" className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:text-black hover:bg-gray-200 md:flex-none ${focusRing}`}>
                <Check className="size-4 green" aria-hidden="true" />
                View Cart
              </Link>
              </>):(<>
              <Button
              onClick={()=>addProductToCartItems(product._id)}
                type="button"
                className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:text-white hover:bg-green-700 md:flex-none ${focusRing}`}
              >
                {loadingForCartBtn?<Spinner/>:(<>
                <ShoppingCart className="size-4" aria-hidden="true" />
                Add to Cart
                </>)}
              </Button>
              </>)}
              {/* Visual only: remove needs client-side logic outside this file */}
              <Button
              onClick={()=>removeItemFromWishList(product._id)}
                type="button"
                aria-label={`Remove ${product.title} from wishlist`}
                className={`flex size-11 shrink-0 items-center justify-center rounded-xl border border-gray-200 text-gray-400 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500 ${focusRing}`}
              >
                {loadingForDeleteBtn?<Spinner/>:<Trash2 className="size-4" aria-hidden="true" />}
                
              </Button>
            </div>
          </li>
  )
}
