"use client"
import React, { useContext } from 'react'
import Link from 'next/link'
import { Lock, ShieldCheck, ShoppingBag, Tag, Truck } from 'lucide-react'
import { UserCartInterface } from '@/types/cart/userCart.type'
import { CartContext } from '@/context/CartContext'
import { cn } from '@/lib/utils'
import { Spinner } from '@/components/ui/spinner'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'


interface MyOrderSummaryProps {
  allCartData: UserCartInterface | null
  /** On the checkout page the main button submits the form instead of linking to /checkout. */
  isCheckOut?: boolean
  isSubmitting?: boolean
  className?: string
}

export default function MyOrderSummary({
  allCartData,
  isCheckOut = false,
  isSubmitting = false,
  className,
}: MyOrderSummaryProps) {
  const {numOfCartItems}=useContext(CartContext)!
  const mainButtonClasses = `border border-0 mt-5 flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-green-600 to-green-700 px-4 py-3.5 text-base font-bold text-white shadow-lg shadow-green-600/25 transition-opacity hover:text-white hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70 ${focusRing}`
  return (
    <aside
      aria-labelledby="order-summary-heading"
      className={cn(
        "w-full self-start overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md lg:sticky lg:top-15",
        className
      )}
    >
      {/* Header */}
      <div className=" bg-linear-to-r from-green-600 to-green-700 px-5 py-4 sm:px-6 sm:py-5">
        <h2
          id="order-summary-heading"
          className="flex items-center gap-2 text-lg font-bold text-white sm:text-xl"
        >
          <ShoppingBag aria-hidden="true" className="size-5" />
          Order Summary
        </h2>
        <p className="mt-1 text-sm text-green-50">
          {numOfCartItems} in your cart
        </p>
      </div>
      <div className="p-4 sm:p-6">
        {/* Free shipping notice */}
        {isCheckOut?<>
        <div className="max-h-64 overflow-y-auto pe-2 space-y-3 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-gray-400 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-track]:bg-transparent">
        {allCartData?.data.products.map((product)=>
          <div
          key={product._id}
          className="flex items-center gap-4 bg-gray-50 rounded-xl px-3 py-3"
        >
          {/* Image */}
          <div className="w-14 h-14 shrink-0 bg-white border border-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
            <Image
            width={200}
            height={200}
              src={product.product.imageCover}
              alt={product.product.title}
              className="w-10 h-10 object-contain"
            />
          </div>

          {/* Title + qty × price */}
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-medium text-gray-800 truncate">
              {product.product.title}
            </h4>
            <p className="text-xs text-gray-500 mt-1">
              {product.count} × {product.price} EGP
            </p>
          </div>

          {/* Total */}
          <span className="text-sm font-bold text-gray-900 shrink-0">
            {product.count * product.price} EGP
          </span>
        </div>
        )}
        </div>
        </>
        :
        <> 
        <div className="flex items-center gap-3 rounded-xl bg-green-50 p-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
            <Truck aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-semibold text-green-800">Free Shipping!</p>
            <p className="text-sm text-green-600">You qualify for free delivery</p>
          </div>
        </div>
        </>
        }

        {/* Totals */}
        <dl className="mt-5 text-sm sm:text-base">
          <div className="flex items-center justify-between gap-4 py-2">
            <dt className="text-gray-500">Subtotal</dt>
            <dd className="text-slate-900">{allCartData?.data.totalCartPrice} EGP</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-2">
            <dt className="text-gray-500">Shipping</dt>
            <dd className="font-semibold text-green-600">FREE</dd>
          </div>
          <div className="mt-2 flex items-center justify-between gap-4 border-t border-dashed border-gray-200 pt-4">
            <dt className="font-semibold text-slate-900">Total</dt>
            <dd className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {allCartData?.data.totalCartPrice}
              </span>
              <span className="text-sm text-gray-400">EGP</span>
            </dd>
          </div>
        </dl>

        {/* Promo code (static: applying a code needs client-side behavior) */}
        <button
          type="button"
          className={`mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 px-4 py-3 text-sm text-gray-600 transition-colors hover:border-green-600 hover:text-green-600 ${focusRing}`}
        >
          <Tag aria-hidden="true" className="size-4" />
          Apply Promo Code
        </button>

        {/* Checkout */}
        {isCheckOut ? (
          <Button type="submit" disabled={isSubmitting} className={mainButtonClasses}>
            {isSubmitting ? (
              <Spinner className="size-5" />
            ) : (
              <Lock aria-hidden="true" className="size-5" />
            )}
            {isSubmitting ? 'Placing Order...' : 'Place Order'}
          </Button>
        ) : (
          <Link href="/checkout" className={mainButtonClasses}>
            <Lock aria-hidden="true" className="size-5" />
            Secure Checkout
          </Link>
        )}

        {/* Trust badges */}
        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-gray-500">
          <li className="flex items-center gap-1.5">
            <ShieldCheck aria-hidden="true" className="size-4 text-green-600" />
            Secure Payment
          </li>
          <li aria-hidden="true" className="hidden h-4 w-px bg-gray-200 min-[360px]:block" />
          <li className="flex items-center gap-1.5">
            <Truck aria-hidden="true" className="size-4 text-blue-500" />
            Fast Delivery
          </li>
        </ul>

        {/* Continue shopping */}
        <div className="mt-5 text-center">
          <Link
            href="/products"
            className={`inline-flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700 ${focusRing}`}
          >
            <span aria-hidden="true">&larr;</span> Continue Shopping
          </Link>
        </div>
      </div>
    </aside>
  )
}
