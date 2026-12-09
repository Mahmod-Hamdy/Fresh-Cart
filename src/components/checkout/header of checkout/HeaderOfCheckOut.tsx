import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb'
import { ArrowLeft, ReceiptText } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function HeaderOfCheckOut() {
  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/cart">Cart</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="font-bold">Checkout</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="my-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-green-600 to-green-700 text-primary-foreground">
              <ReceiptText className="size-5 sm:size-6" />
            </span>
            <h1 className="font-heading text-2xl font-bold sm:text-3xl">Complete Your Order</h1>
          </div>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Review your items and complete your purchase
          </p>
        </div>

        <Link href="/cart" className="flex items-center gap-2 text-primary hover:underline">
          <ArrowLeft className="size-4" />
          Back to Cart
        </Link>
      </div>

    </>
  )
}
