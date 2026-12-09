"use client"
import { useState } from "react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { ChevronDown, ClipboardCheck, PhoneCall } from "lucide-react"

import { Calendar, CircleCheck, CircleDollarSign, Clock, CreditCard, MapPin, Package } from 'lucide-react'
import { AllOrdersInterface } from '@/types/all orders/allOrders.types'
import Image from "next/image";


export default function MyAllOrders({myOnlyOrder}:{myOnlyOrder:AllOrdersInterface}) {
  const [open, setOpen] = useState(false)
    const itemsCount = myOnlyOrder.cartItems.reduce(
    (sum, item) => sum + item.count,
    0
  );

  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <section aria-label="My orders list" className="w-full overflow-x-hidden mb-5">
      <Collapsible open={open} onOpenChange={setOpen}>
      <ul className="flex flex-col gap-4">
            <li key={myOnlyOrder.id}>
              <article
                aria-labelledby={`order-${myOnlyOrder.id}-title`}
                className="w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex items-start gap-3 sm:gap-5">
                  {/* Thumbnail + extra items badge */}
                  <div className="relative shrink-0">
                    <div className="flex size-16 items-center justify-center overflow-hidden rounded-xl border border-gray-100 bg-gray-50 sm:size-24">
                      {/* <Package aria-hidden="true" strokeWidth={1.5} className="size-7 text-gray-400 sm:size-10" /> */}
                      <Image
                      width={200}
                      height={200}
                      src={myOnlyOrder.cartItems[0].product.imageCover}
                      alt={myOnlyOrder.cartItems[0].product.title}
                      />
                    </div>
                  </div>
                  {/* Order info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        {myOnlyOrder.isDelivered===false?(<>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">
                          <Clock aria-hidden="true" className="size-3.5" />
                          Processing
                        </span>
                        </>):(<>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                          <CircleCheck aria-hidden="true" className="size-3.5" />
                          Completed
                        </span>
                        </>)}
                        <h3
                          id={`order-${myOnlyOrder.id}-title`}
                          className="mt-2 text-lg font-bold leading-tight text-gray-900 sm:text-xl"
                        >
                          # {myOnlyOrder.id}
                        </h3>
                      </div>
                      {myOnlyOrder.paymentMethodType?.toLowerCase()==="cash"?(<>
                      <span
                        title="Cash on delivery"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold capitalize text-emerald-700 sm:px-3 sm:text-sm"
                      >
                        <CircleDollarSign aria-hidden="true" className="size-4 shrink-0 sm:size-5" />
                        <span>
                        {myOnlyOrder.paymentMethodType}
                        </span>
                      </span>
                      </>):(<>
                      <span
                        title="Card payment"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold capitalize text-indigo-700 sm:px-3 sm:text-sm"
                      >
                        <CreditCard aria-hidden="true" className="size-4 shrink-0 sm:size-5" />
                        <span>
                        {myOnlyOrder.paymentMethodType}
                        </span>
                      </span>
                      </>)}
                    </div>
                    {/* Metadata */}
                    <ul className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-gray-500 sm:text-sm">
                      <li className="inline-flex items-center gap-1.5">
                        <Calendar aria-hidden="true" className="size-3.5 shrink-0 sm:size-4" />
                        <time dateTime={myOnlyOrder.createdAt}>{dateFormatter.format(new Date(myOnlyOrder.createdAt))}</time>
                      </li>
                      <li aria-hidden="true" className="size-1 rounded-full bg-gray-300" />
                      <li className="inline-flex items-center gap-1.5">
                        <Package aria-hidden="true" className="size-3.5 shrink-0 sm:size-4" />
                        {itemsCount} {itemsCount === 1 ? 'item' : 'items'}
                      </li>
                      {myOnlyOrder.shippingAddress&&(<>
                      <li aria-hidden="true" className="size-1 rounded-full bg-gray-300" />
                      <li className="inline-flex min-w-0 max-w-full items-center gap-1.5">
                        <MapPin aria-hidden="true" className="size-3.5 shrink-0 sm:size-4" />
                        <span className="truncate">{myOnlyOrder.shippingAddress.city}</span>
                      </li>
                      </>)}
                    </ul>
          
                    {/* Total + Details */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 sm:mt-4">
                      <p className="flex items-baseline gap-1">
                        <span className="sr-only">Total:</span>
                        <span className="text-xl font-bold text-gray-900 sm:text-2xl">{myOnlyOrder.totalOrderPrice}</span>
                        <span className="text-xs font-medium text-gray-400 sm:text-sm">EGP</span>
                      </p>
          


          <CollapsibleTrigger
            className={`inline-flex min-h-10 w-28 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 ${
              open
                ? "bg-green-600 text-white hover:bg-green-700"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {open ? "Hide" : "Details"}
            <ChevronDown
              aria-hidden="true"
              className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </CollapsibleTrigger>
                    </div>
                  </div>
                </div>
                <CollapsibleContent className="mt-4 p-0">
                <div className="flex border-t items-center gap-3 justify-start py-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-green-600 text-white">
                    <ClipboardCheck aria-hidden="true" className="size-5.5" />
                  </span>
                  <h2 className="font-extrabold text-[20px]">Order Items</h2>
                </div>
                  <div className="flex items-center justify-between rounded-xl mb-4 w-full">
                    <ul className="flex flex-col gap-4 mb-4 w-full">
                      {myOnlyOrder.cartItems.map((product)=>(
                        <li className="flex items-center bg-gray-100 justify-between rounded-xl overflow-hidden p-4 gap-3" key={product._id}>
                          <div className="flex items-center gap-5">
                        <div>
                            <Image
                            src={product.product.imageCover}
                            alt={product.product.title}
                            width={48}
                            height={48}
                            className="rounded-lg"
                            />
                        </div>
                        <div>
                            <p className="mb-1">{product.product.title}</p>
                            <p>{product.count} × {product.price} EGP</p>
                        </div>
                          </div>
                        <div className="font-bold">
                          <p>{product.count*product.price}</p>
                          <p>EGP</p>
                        </div>
                        </li>
                      ))}
                    </ul>
                  </div>
          <div className="grid grid-cols-1 gap-4 rounded-2xl  p-3 sm:p-4 lg:grid-cols-2">
            {/* Delivery Address */}
            <section
              aria-labelledby={`order-${myOnlyOrder.id}-address`}
              className="min-w-0 rounded-xl border border-gray-200 bg-white p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                  <MapPin aria-hidden="true" className="size-3.5" fill="currentColor" stroke="white" />
                </span>
                <h3 id={`order-${myOnlyOrder.id}-address`} className="text-sm font-semibold text-gray-900">
                  Delivery Address
                </h3>
              </div>

              <p className="mt-3 wrap-break-word text-base text-gray-900">{myOnlyOrder.shippingAddress?.city}</p>
              <p className="mt-2 wrap-break-word text-sm text-gray-500">{myOnlyOrder.shippingAddress?.details}</p>

              <p className="mt-3 flex items-center gap-3 text-sm text-gray-600">
                <PhoneCall className="size-5"/>
                <span className="break-all font-bold">{myOnlyOrder.user.phone}</span>
              </p>
            </section>

            {/* Order Summary */}
            <section
              aria-labelledby={`order-${myOnlyOrder.id}-summary`}
              className="min-w-0 rounded-xl border border-amber-200 bg-amber-100/70 p-4"
            >
              <div className="flex items-center gap-2">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-amber-500 text-white">
                  <Clock aria-hidden="true" className="size-3.5" />
                </span>
                <h3 id={`order-${myOnlyOrder.id}-summary`} className="text-sm font-semibold text-gray-900">
                  Order Summary
                </h3>
              </div>

              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-gray-600">Subtotal</dt>
                  <dd className="text-gray-700">{myOnlyOrder.totalOrderPrice} EGP</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-gray-600">Shipping</dt>
                  <dd className="text-gray-700">Free</dd>
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-amber-200 pt-3">
                  <dt className="font-semibold text-gray-900">Total</dt>
                  <dd className="text-base font-bold text-gray-900 sm:text-lg">{myOnlyOrder.totalOrderPrice} EGP</dd>
                </div>
              </dl>
            </section>
          </div>
        </CollapsibleContent>
              </article>
            </li>
    </ul>
    </Collapsible>
    </section>
  )
}
