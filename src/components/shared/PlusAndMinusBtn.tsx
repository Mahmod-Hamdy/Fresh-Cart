"use client";
import React, { useContext } from "react";
// import { updateProductCartForUser } from "@/actions/cart/updateUserCart.actions";
import { CartContext } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";


const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'

const quantityButtonDisabledStyles =  "disabled:pointer-events-auto disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 disabled:hover:bg-muted disabled:hover:text-muted-foreground";



export default function PlusAndMinusBtn({productId,productCount,updateProductCart}:{productId:string,productCount:number,updateProductCart:(productId: string, productCount: number) => Promise<void>}) {

const { getNumOfCartItems } = useContext(CartContext)!;
async function updateProductCartForUser(id:string,count:number){
    try {
      const response = await updateProductCart(id,count)
      console.log(response)
      getNumOfCartItems()
    } catch (error) {
      console.log(error)
    }
  }
  return (<>
    <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50">
  <Button
                    onClick={()=>updateProductCartForUser(productId,productCount-1)}
                      type="button"
                      disabled={productCount==1}
                      className={quantityButtonDisabledStyles}
                      aria-label={`Decrease quantity of {product.product.title}`}
                    >
                      <Minus aria-hidden="true" className="size-4" />
                    </Button>
                    <span
                      aria-label={`Quantity: {product.product.quantity}`}
                      className="w-8 text-center text-sm font-semibold text-slate-900"
                    >
                      {productCount}
                    </span>
                    <Button
                    onClick={()=>updateProductCartForUser(productId,productCount+1)}
                      type="button"
                      aria-label={`Increase quantity of {product.product.title}`}
                      className={`flex size-9 items-center justify-center rounded-r-xl text-gray-600 hover:text-green-600 ${focusRing}`}
                    >
                      <Plus aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
  </>
  );
}
