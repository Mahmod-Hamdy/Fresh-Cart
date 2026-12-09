import React from 'react'
import Link from 'next/link'
import {  Package } from 'lucide-react'
import FilterOfBeautyAndHealth from './FilterOfBeautyAndHealth'



const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'

export default function NoProductFound() {
  return (
    <section
      aria-labelledby="no-products-heading"
      className="w-full overflow-hidden bg-white py-6 sm:py-8"
    >
      <div className="container mx-auto px-4">
        {/* Active filters row */}
<FilterOfBeautyAndHealth/>

        <p className="mt-4 text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-900">0</span> products
        </p>

        {/* Empty state */}
        <div className="flex flex-col items-center justify-center px-2 py-14 text-center sm:py-20">
          <div className="mb-5 flex size-20 items-center justify-center rounded-full bg-gray-100 sm:size-24">
            <Package aria-hidden="true" className="size-9 text-gray-400 sm:size-10" />
          </div>

          <h2
            id="no-products-heading"
            className="text-lg font-bold text-slate-900 sm:text-xl"
          >
            No Products Found
          </h2>

          <p className="mt-2 max-w-sm text-sm text-slate-500 sm:text-base">
            No products match your current filters.
          </p>

          <Link
            href="/products"
            className={`mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-700 sm:text-base ${focusRing}`}
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  )
}
