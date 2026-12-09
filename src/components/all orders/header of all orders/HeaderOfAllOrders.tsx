import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { AllOrdersInterface } from '@/types/all orders/allOrders.types'
import { Package, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import React from 'react'



export default function HeaderOfAllOrders({myOrders}:{myOrders:AllOrdersInterface[]}) {

  return (
    <header aria-labelledby="my-orders-heading" className="w-full overflow-x-hidden mb-6">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList className="text-sm">
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>/</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage className="font-medium text-gray-900">My Orders</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {/* Title group + action */}
      <div className="mt-5 flex flex-col gap-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-green-500 to-green-600 text-white shadow-md shadow-green-600/20 sm:size-14">
            <Package aria-hidden="true" className="size-6 sm:size-7" />
          </span>
          <div className="min-w-0">
            <h1
              id="my-orders-heading"
              className="font-heading text-2xl font-bold leading-tight text-gray-900 sm:text-3xl"
            >
              My Orders
            </h1>
            <p className="mt-1 text-sm wrap-break-word text-gray-500 sm:text-base">
              Track and manage your {myOrders.length} orders
            </p>
          </div>
        </div>

        <Link
          href="/products"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-lg text-sm font-medium text-green-600 transition-colors hover:text-green-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 sm:text-base"
        >
          <ShoppingBag aria-hidden="true" className="size-4" />
          Continue Shopping
        </Link>
      </div>
    </header>
  )
}
