import React from 'react'
import Link from 'next/link'
import { ArrowRight, PackageOpen } from 'lucide-react'

// No dedicated category routes exist yet, so these point to /products with a
// category query param as placeholder destinations.
const popularCategories = [
  { name: 'Electronics', href: '/products?category=electronics' },
  { name: 'Fashion', href: '/products?category=fashion' },
  { name: 'Home', href: '/products?category=home' },
  { name: 'Beauty', href: '/products?category=beauty' },
]

export default function MyEmptyCart() {
  return (
    <section
      aria-labelledby="empty-cart-heading"
      className="flex w-full items-center justify-center bg-white px-4 py-12 sm:py-16 md:py-20"
    >
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="mb-6 flex size-24 items-center justify-center rounded-full bg-gray-100 sm:mb-8 sm:size-28 md:size-32">
          <PackageOpen
            aria-hidden="true"
            strokeWidth={1.5}
            className="size-11 text-gray-400 sm:size-12 md:size-14"
          />
        </div>

        <h2
          id="empty-cart-heading"
          className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl"
        >
          Your cart is empty
        </h2>

        <p className="mb-8 text-sm leading-relaxed text-gray-500 sm:text-base">
          Looks like you haven&apos;t added anything to your cart yet.
          <br className="hidden sm:block" />{' '}
          Start exploring our products!
        </p>

        <Link
          href="/products"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3 text-sm font-semibold text-white shadow-md shadow-green-600/20 transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 sm:px-8 sm:text-base"
        >
          Start Shopping
          <ArrowRight aria-hidden="true" className="size-4 sm:size-5" />
        </Link>

        <hr className="my-8 w-full max-w-xs border-gray-100 sm:my-10" />

        <p className="mb-4 text-sm text-gray-400">Popular Categories</p>

        <nav aria-label="Popular categories">
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {popularCategories.map((category) => (
              <li key={category.name}>
                <Link
                  href={category.href}
                  className="inline-flex min-h-9 items-center rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
