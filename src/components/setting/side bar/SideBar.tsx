"use client"
import { ChevronRight, MapPin, Settings } from 'lucide-react'
import Link from 'next/link'

import { usePathname } from 'next/navigation'
import React from 'react'


export default function SideBar() {
  const pathName=usePathname()
  return (
    <aside
      aria-labelledby="account-sidebar-heading"
      className="w-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
    >
      <div className="border-b border-gray-100 px-5 py-4">
        <h2 id="account-sidebar-heading" className="text-base font-bold text-gray-900">
          My Account
        </h2>
      </div>

      <nav aria-label="My Account" className="p-3">
        <ul className="flex flex-col gap-1">
            <li >
              <Link
                href='/addresses'
                className={`group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 ${
                    pathName==="/addresses"? 'bg-green-50 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${
                    pathName==="/addresses"? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <MapPin aria-hidden="true" className="size-4.5" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium">My Addresses</span>
                <ChevronRight
                  aria-hidden="true"
                  className={`size-4 shrink-0 ${pathName==="/addresses" ? 'text-green-600' : 'text-gray-400'}`}
                />
              </Link>
            </li>
            <li >
              <Link
                href='/profile'
                className={`group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 ${
                  pathName==="/profile"
                    ? 'bg-green-50 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${
                    pathName==="/profile" ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  <Settings aria-hidden="true" className="size-4.5" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-medium">Settings</span>
                <ChevronRight
                  aria-hidden="true"
                  className={`size-4 shrink-0 ${pathName==="/profile" ? 'text-green-600' : 'text-gray-400'}`}
                />
              </Link>
            </li>
        </ul>
      </nav>
    </aside>
  )
}
