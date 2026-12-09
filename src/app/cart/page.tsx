"use client"
import MyFullCart from "@/components/cart/my full cart/MyFullCart";
import MyOrderSummary from "@/components/cart/order summary/MyOrderSummary";
import { getUserCart } from "@/actions/cart/getUserCart.actions";
import { useContext, useEffect, useState } from "react";
import { Product,UserCartInterface } from "@/types/cart/userCart.type";
import { ArrowLeft, House, ShoppingCart, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import MyEmptyCart from "@/components/cart/my empty cart/MyEmptyCart";
import { clearUserCart } from "@/actions/cart/clearCart.actions";
import Loading from "../loading";
import { CartContext } from "@/context/CartContext";
import { AddToCartFromWishListContext } from "@/context/AddToCartFromWishList";

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'

export default function CartPage() {
  const [cartData, setCartData] = useState<Product[] | []>([])
  const [numberOfCart, setNumberOfCart] = useState<number|null>(null)
  const [loading, setIsLoading] = useState(true)
  const [allCartData, setAllCartData] = useState<UserCartInterface|null>(null)
  const {getNumOfCartItems}=useContext(CartContext)!
  const{numOfCartItems}=useContext(CartContext)!
  const{clearAllCartItems}=useContext(AddToCartFromWishListContext)!
useEffect(()=>{
  async function getCart(){
    setIsLoading(true)
    try {
      const response :UserCartInterface = await getUserCart();
      console.log(response);
      setAllCartData(response)
      setCartData(response.data.products)
      setNumberOfCart(response.numOfCartItems)
      setIsLoading(false)
      console.log(cartData)
    } catch (error) {
      console.log(error)
    }
  }
  getCart()
},[])
async function clearCart(){
  try {
    const response = await clearUserCart()
    console.log(response);
    // setCartData(response.data.products)
    setCartData(response.data.products)
    getNumOfCartItems()
    clearAllCartItems()
  } catch (error) {
    console.log(error)
  }finally{
    setIsLoading(false)
  }
  
}
if(loading===true){
  return(<>
  <Loading/>
  </>)
}
if(cartData.length===0){
  return(<>
  <MyEmptyCart/>
  </>)
}
  return (
    <div className="container mx-auto grid grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink className="inline-flex items-center gap-1" href="/">
              <House aria-hidden="true" className="size-4" />
              Home
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-medium">Shopping Cart</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <header className="mb-6 sm:mb-8">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm sm:size-12">
            <ShoppingCart aria-hidden="true" className="size-5 sm:size-6" />
          </span>
          <h1 id="cart-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Shopping Cart
          </h1>
        </div>
        <p className="mt-3 text-sm text-gray-500 sm:text-base">
          You have{' '}
          <span className="font-semibold text-green-600">
            {numOfCartItems}
          </span>{' '}
          in your cart
        </p>
      </header>
        {cartData.map((product)=> <MyFullCart key={product._id} product={product} setCartData={setCartData} setAllCartData={setAllCartData}/>)}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-6">
        <Link
          href="/products"
          className={`inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700 ${focusRing}`}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Continue Shopping
        </Link>
        <Button
        onClick={clearCart}
          className={`inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-red-500 ${focusRing} hover:bg-red-100`}
        >
          <Trash2 aria-hidden="true" className="size-4" />
          Clear all items
        </Button>
      </div>
      </div>
      <MyOrderSummary allCartData={allCartData}/>
    </div>
  );
}
