import React from 'react'
import Link from 'next/link'
import { Heart, ArrowRight } from 'lucide-react'

export default function EmptyWishList() {
  return (
    <section className="w-full overflow-x-hidden bg-white">
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center sm:py-20 lg:py-24">
        <div className="mb-5 flex size-20 items-center justify-center rounded-2xl bg-gray-100 sm:mb-6 sm:size-24">
          <Heart className="size-9 text-gray-400 sm:size-10" strokeWidth={1.75} aria-hidden="true" />
        </div>

        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
          Your wishlist is empty
        </h2>

        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Browse products and save your favorites here.
        </p>

        <Link
          href="/products"
          className="mt-6 inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 sm:mt-8 sm:text-base"
        >
          Browse Products
          <ArrowRight className="size-4 sm:size-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
