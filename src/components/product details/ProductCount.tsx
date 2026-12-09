"use client"
import { useState } from "react";
import PlusAndMinusBtn from "@/components/shared/PlusAndMinusBtn";
import AddToCartBtn from "@/components/product details/AddToCartBtn";

export default function ProductQuantity({ productId,productDetails,productPrice,children }: { productId: string,productDetails:number,productPrice:number,children?:React.ReactNode }) {
  const [count, setCount] = useState<number>(1);

  // Local only: keep the quantity between 1 and the available stock.
  async function updateProductCart(_id: string, newCount: number) {
    setCount(Math.min(Math.max(newCount, 1), productDetails));
  }

  return (
    <>
    <div className="mt-6">
        <label className="mb-2 block text-sm font-medium text-gray-700">
            Quantity
            </label>
            <div className="flex flex-wrap items-center gap-4">
                <PlusAndMinusBtn productId={productId} productCount={count} updateProductCart={updateProductCart}/>
            {/* DATA: quantity */}
            <span className="text-sm text-gray-500">
                {productDetails} available
            </span>
        </div>
    </div>
    {/* Total price — DATA: price * quantity */}
        <div className="mt-6 flex items-center justify-between gap-4 rounded-lg bg-gray-50 p-4">
            <span className="text-gray-600">Total Price:</span>
                <span className="text-2xl font-bold text-green-600">
            {productPrice*count} EGP
            </span>
        </div>
    {/* Cart / Buy — children is the Buy Now button from the page */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <AddToCartBtn productId={productId} count={count}/>
            {children}
        </div>
    </>
  );
}
