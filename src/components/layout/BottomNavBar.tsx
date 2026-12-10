"use client";
import { Heart, Home, Package, ShoppingCart } from 'lucide-react'
import { useContext } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { CartContext } from "@/context/CartContext";
import { WishListContext } from "@/context/WishListContext";
import { Badge } from '../ui/badge';

export default function BottomNavBar() {
      const { data: session, status } = useSession();
      const{numOfCartItems}=useContext(CartContext)!
      const{numOfWishList}=useContext(WishListContext)!
      console.log(session)
      const pathname = usePathname()
      // Home is active only on "/"; other links also match their sub-pages (e.g. /allorders/123)
      const isActive = (href: string) =>
        href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`)
      const linkClass = (href: string) =>
        `flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 ${
          isActive(href)
            ? "bg-green-50 text-green-600"
            : "text-gray-700 hover:bg-green-50 hover:text-green-600"
        }`
  return (
    <div className='lg:hidden sticky bottom-0 z-40 w-full border-t border-gray-100 bg-white/95 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md shadow-[0_-4px_16px_rgba(0,0,0,0.06)]'>
      <ul className='container mx-auto flex items-center gap-1 px-2'>
        <Link
        href={"/"}
        aria-current={isActive("/") ? "page" : undefined}
        className={linkClass("/")}>
            <Home aria-hidden="true" className="size-5.5"/>
            <span className="text-xs font-medium">Home</span>
        </Link>
        <Link 
        href="/wishlist"
        aria-current={isActive("/wishlist") ? "page" : undefined}
        className={linkClass("/wishlist")}>
            <div className="relative flex flex-col items-center gap-0.5">
            <Heart aria-hidden="true" className="size-5.5 mx-auto"/>
            <span className="text-xs font-medium">Wishlist</span>
            {numOfWishList>0 &&
                  <Badge
                  variant="default"
                  className="absolute -top-2 right-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-red-600 p-0 text-[10px] text-white"
                >
                  {numOfWishList}
                </Badge>
                }
                </div>
        </Link>
        <Link 
        href="/cart"
        aria-current={isActive("/cart") ? "page" : undefined}
        className={linkClass("/cart")}>
            <div className="relative flex flex-col items-center gap-0.5">
            <ShoppingCart aria-hidden="true" className="size-5.5"/>
            <span className="text-xs font-medium">Cart</span>
            {numOfCartItems > 0 && 
                <Badge
                  variant="default"
                  className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full border-2 border-white bg-green-600 p-0 text-[10px] text-white"
                >
                  {numOfCartItems}
                </Badge>
                }
                </div>
        </Link>
        <Link
        href="/allorders"
        aria-current={isActive("/allorders") ? "page" : undefined}
        className={linkClass("/allorders")}>
            <Package aria-hidden="true" className="size-5.5"/>
            <span className="text-xs font-medium">Orders</span>
        </Link>
      </ul>
    </div>
  )
}
