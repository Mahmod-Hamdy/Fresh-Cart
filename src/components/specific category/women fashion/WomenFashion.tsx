import { Handbag } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function WomenFashion() {
  return (
    <>
      <section
      aria-labelledby="all-products-heading"
      className="w-full overflow-hidden bg-linear-to-r from-green-600 via-green-500 to-emerald-400 text-white"
    >
      <div className="container mx-auto px-4 py-8 sm:py-10 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-white/80">
            <li>
              <Link
                href="/"
                className="transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/60">
              /
            </li>
            <li aria-current="page">
              <Link
                href="/categories"
                className="transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
              >
                Categories
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/60">
              /
            </li>
            <li aria-current="page" className="font-medium text-white">
               Women&apos;s Fashion
            </li>
          </ol>
        </nav>

        {/* Icon and title */}
        <div className="mt-5 flex items-center gap-4 sm:mt-6 sm:gap-5">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/25 backdrop-blur-sm sm:size-16">
            <Handbag aria-hidden="true" className="size-7 text-white sm:size-8" />
          </span>
          <div className="min-w-0">
            <h1
              id="all-products-heading"
              className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
            >
               Women&apos;s Fashion
            </h1>
            <p className="mt-1 text-sm text-white/85 sm:text-base">
                Browse products in  Women&apos;s Fashion
            </p>
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
