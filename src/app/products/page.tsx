import AllProductCards from '@/components/products/all product cards/AllProductCards'
import AllProductCartSkeleton from '@/components/products/all product cards/AllProductCartSkeleton'
import AllProductsHeader from '@/components/products/all product header/AllProductsHeader'
import React, { Suspense } from 'react'

export default function page() {
  return (
    <>
      <AllProductsHeader/>
      <Suspense fallback=<AllProductCartSkeleton/> >
      <AllProductCards/>
      </Suspense>
    </>
  )
}
