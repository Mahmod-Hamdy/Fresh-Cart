import React from 'react'
import Link from 'next/link'
import { ArrowRight, Package } from 'lucide-react'

export default function NoOrdersYet() {
  return (
    <section
      aria-labelledby="no-orders-heading"
      className="flex w-full items-center justify-center overflow-x-hidden bg-white px-4 py-12 sm:py-16 md:py-20"
    >
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-6 flex size-20 items-center justify-center rounded-full bg-gray-100 sm:mb-8 sm:size-28 md:size-32">
          <Package
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-9 text-gray-400 sm:size-12 md:size-14"
          />
        </div>

        <h2
          id="no-orders-heading"
          className="mb-3 text-xl font-bold text-balance wrap-break-word text-gray-900 sm:text-2xl"
        >
          You haven&apos;t placed any orders yet
        </h2>

        <p className="mb-8 text-sm leading-relaxed text-pretty wrap-break-word text-gray-500 sm:text-base">
          When you place an order, it will appear here.
        </p>

        <Link
          href="/products"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-green-600/20 transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 sm:min-h-12 sm:px-8 sm:py-3 sm:text-base"
        >
          Start Shopping
          <ArrowRight aria-hidden="true" className="size-4 sm:size-5" />
        </Link>
      </div>
    </section>
  )
}
