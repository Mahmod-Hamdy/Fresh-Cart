"use client"
import { getLoggedUserWishlist } from '@/actions/wish list/getItemsFromWishList.actions'
import EmptyWishList from '@/components/wish list/empty wish list/EmptyWishList'
import FullWishList from '@/components/wish list/full wish list/FullWishList'
import { ItemDataInterface } from '@/types/wish list/wishList.types'
import React, { useEffect, useState } from 'react'
import Loading from "../loading";
import Link from 'next/link'
import { Heart,ArrowLeft } from 'lucide-react'
const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'

export default function WishlistPage() {
    const [wishListItems, setWishListItems] = useState<ItemDataInterface[]|null>(null)
    const[isLoading,setIsLoading]=useState(true)
  useEffect(()=>{
  async function getItemsOfUserInWishList(){
    setIsLoading(true)
    try {
    const response=await getLoggedUserWishlist()
    console.log(response,"responseFromWishList")
    setWishListItems(response.data)
    setIsLoading(false)
  } catch (error) {
    console.log(error)
  }
    finally {
    setIsLoading(false)
  }
}
  getItemsOfUserInWishList()
},[])
if(isLoading===true){
  return(<>
  <Loading/>
  </>)
}
if(!wishListItems || wishListItems.length === 0){
    return(<>
  <EmptyWishList/>
  </>)
}
  return (
    <>
      <section
      aria-labelledby="wishlist-heading"
      className="mx-auto w-full max-w-7xl overflow-x-hidden px-4 py-8 sm:px-6 lg:px-8 lg:py-10"
    >
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <li>
            <Link href="/" className={`rounded transition-colors hover:text-green-600 ${focusRing}`}>
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-gray-400">/</li>
          <li aria-current="page" className="font-medium text-gray-900">
            Wishlist
          </li>
        </ol>
      </nav>
      {/* Heading */}
      <div className="mb-8 flex items-center gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-50 sm:size-14">
          <Heart className="size-6 fill-red-500 text-red-500 sm:size-7" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h1 id="wishlist-heading" className="text-2xl font-bold text-gray-900 sm:text-3xl">
            My Wishlist
          </h1>
          <p className="mt-0.5 text-sm text-gray-500">{wishListItems.length} item saved</p>
        </div>
      </div>
      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {/* Column headings (tablet/desktop) */}
        <div
          aria-hidden="true"
          className="hidden grid-cols-12 gap-4 border-b border-gray-200 bg-gray-50 px-6 py-4 text-sm font-medium text-gray-500 md:grid"
        >
          <span className="col-span-5">Product</span>
          <span className="col-span-2 text-center">Price</span>
          <span className="col-span-2 text-center">Status</span>
          <span className="col-span-3 text-center">Actions</span>
        </div>
        <ul>
    {wishListItems?.map((product)=><FullWishList product={product} key={product._id} setWishListItems={setWishListItems}/>)}
    </ul>
      </div>
      {/* Continue shopping */}
      <Link
        href="/products"
        className={`mt-6 inline-flex items-center gap-2 rounded text-sm font-medium text-gray-500 transition-colors hover:text-green-600 ${focusRing}`}
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Continue Shopping
      </Link>
    </section>
    </>
  )
}
