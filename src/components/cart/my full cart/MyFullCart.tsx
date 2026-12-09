"use client"
import {  Trash2 } from 'lucide-react'
import { Product, UserCartInterface} from "@/types/cart/userCart.type";
import { removeProductFromCart } from '@/actions/cart/deleteProductFromCart.actions';
import { updateProductCartForUser } from '@/actions/cart/updateUserCart.actions';
import { Button } from '@/components/ui/button';
import { useContext } from 'react';
import { CartContext } from '@/context/CartContext';
import { AddToCartFromWishListContext } from '@/context/AddToCartFromWishList';
import Image from 'next/image';
import PlusAndMinusBtn from '@/components/shared/PlusAndMinusBtn';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'

const formatPrice = (value: number) => `${value.toLocaleString('en-US')} EGP`

export default function MyFullCart({product,setCartData,setAllCartData}:{product:Product,setCartData:(products:Product[])=>void,setAllCartData:(allCartData:UserCartInterface)=>void}) {
  const {getNumOfCartItems}=useContext(CartContext)!
  const {deleteThisProductFromCartItems}=useContext(AddToCartFromWishListContext)!
  async function deleteCard(id:string) {
    try {
      const response =await removeProductFromCart(id)
      console.log(response)
      setCartData(response.data.products)
      getNumOfCartItems()
      setAllCartData(response)
      deleteThisProductFromCartItems(id)
    } catch (error) {
      console.log(error)
    }
  }
  async function updateProductCart(id:string,count:number){
    try {
      const response = await updateProductCartForUser(id,count)
      console.log(response)
      setCartData(response.data.products)
      getNumOfCartItems()
      setAllCartData(response)
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <section aria-labelledby="cart-heading" className="w-full min-w-0">
      <ul className="flex flex-col gap-4">
            <li key={product.product._id} className="mb-5">
              <article className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="size-20 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 p-2 sm:size-24">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <Image
                    width={40}
                    height={40}
                      src={product.product.imageCover}
                      alt={product.product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <h2 className="truncate text-base font-semibold text-slate-900">
                      {product.product.title}
                    </h2>
                    <span className="mt-1.5 inline-block rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700">
                      {product.product.category.name}
                    </span>
                    <p className="mt-2 font-bold text-green-600">
                      {formatPrice(product.price)}
                      <span className="d-inline-block ms-1 text-xs text-gray-400"> per unit</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-gray-100 pt-4 sm:justify-end sm:gap-5 sm:border-0 sm:pt-0">
                  {/* Static controls: quantity changes need client-side state */}
                  {/* <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50">
                    <Button
                    onClick={()=>updateProductCart(product.product._id,product.count-1)}
                      type="button"
                      // {product.count==1 && className=disabledButton}
                      className={quantityButtonDisabledStyles}
                      disabled={product.count==1}
                      aria-label={`Decrease quantity of ${product.product.title}`}
                      // className={`flex size-9 items-center justify-center rounded-l-xl text-gray-600 hover:text-green-600 ${focusRing}`}
                    >
                      <Minus aria-hidden="true" className="size-4" />
                    </Button>
                    <span
                      aria-label={`Quantity: ${product.product.quantity}`}
                      className="w-8 text-center text-sm font-semibold text-slate-900"
                    >
                      {product.count}
                    </span>
                    <Button
                    onClick={()=>updateProductCart(product.product._id,product.count+1)}
                      type="button"
                      aria-label={`Increase quantity of ${product.product.title}`}
                      className={`flex size-9 items-center justify-center rounded-r-xl text-gray-600 hover:text-green-600 ${focusRing}`}
                    >
                      <Plus aria-hidden="true" className="size-4" />
                    </Button>
                  </div> */}
                    <PlusAndMinusBtn productId={product.product._id} productCount={product.count} updateProductCart={updateProductCart}/>
                  <div className="text-right sm:min-w-20">
                    <p className="text-xs text-gray-400">Total</p>
                    <p className="font-bold text-slate-900">{product.count * product.price }</p>
                  </div>

                  <Button
                    type="button"
                    onClick={()=>deleteCard(product.product._id)}
                    aria-label={`Remove ${product.product.title} from cart`}
                    className={`flex size-10 shrink-0 items-center justify-center rounded-xl border border-red-200 text-red-500 transition-colors hover:bg-red-50 ${focusRing}`}
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              </article>
            </li>
      </ul>
    </section>
  )
}
