import { Filter , X, Handbag } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'
export default function FilterOfWomenFashion() {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Filter aria-hidden="true" className="size-4 shrink-0" />
                Active Filters:
              </span>
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-green-300 px-3 py-1 text-sm font-medium text-green-700">
                <Handbag  aria-hidden="true" className="size-3.5 shrink-0" />
                <span className="truncate">Women Fashion</span>
                <Link
                  href="/products"
                  aria-label={`Remove Women Fashion filter`}
                  className={`-mr-1 ml-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full transition-colors  ${focusRing}`}
                >
                  <X aria-hidden="true" className="size-3.5" />
                </Link>
              </span>
              <Link
                href="/products"
                className={`rounded text-sm text-slate-500 underline underline-offset-2 transition-colors hover:text-slate-800 ${focusRing}`}
              >
                Clear all
              </Link>
            </div>
  )
}