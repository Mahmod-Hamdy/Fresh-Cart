"use client";
import { useContext,useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import Form from "next/form";
import {
  ChevronDown,
  Headset,
  Heart,
  Menu,
  Package,
  Search,
  ShoppingCart,
  User,
  X
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSession } from "next-auth/react";
import ProfileInformation from "../profile-icon/ProfileInformation";
import { Badge } from "../ui/badge";
import { CartContext } from "@/context/CartContext";
import { WishListContext } from "@/context/WishListContext";

// *these Variables for links in navBar
const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Categories", href: "/categories"},
  { label: "Brands", href: "/brands" },
];


// *this function for logo in navBar
function Logo() {
  return (
    <Link
      href="/"
      aria-label="FreshCart home"
      className="flex shrink-0 items-center gap-3 text-green-600"
    >
      <span className="flex size-8 items-center justify-center rounded-lg text-white">
        <ShoppingCart aria-hidden="true" className="size-7 text-green-600" />
      </span>
      <span className="text-[24px] font-bold tracking-tight">
        Fresh <span className="text-gray-900">Cart</span>
      </span>
    </Link>
  );
}

// *this function for Search in navBar and i need to handle it
function SearchForm({
  className = "",
  onSubmit,
}: {
  className?: string;
  onSubmit?: () => void;
}) {
  const inputId = useId();

  return (
    <Form
      action="/search"
      role="search"
      onSubmit={onSubmit}
      className={`relative ${className}`}
    >
      <label htmlFor={inputId} className="sr-only">
        Search products
      </label>
      <input
        id={inputId}
        type="search"
        name="q"
        placeholder="Search for products, brands and more…"
        className="h-10 w-full rounded-full border border-gray-200 bg-gray-100 pr-12 pl-4 text-sm text-gray-700 placeholder:text-gray-400 focus:border-green-600 focus:bg-white focus:outline-none"
      />
      <Button
        type="submit"
        aria-label="Search"
        className="absolute top-1 right-1 flex size-8 items-center justify-center rounded-full bg-green-600 text-white transition-colors hover:bg-green-700 focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-1 focus-visible:outline-none"
      >
        <Search aria-hidden="true" className="size-4" />
      </Button>
    </Form>
  );
}

// *this function for Links (Home - Shop - Category - Brands - orders - wishlist - cart) in navBar
export default function Navbar() {
  // const session = useSession()
  // const {session} = useSession()!
  const { data: session, status } = useSession();
  const{numOfCartItems}=useContext(CartContext)!
  const{numOfWishList}=useContext(WishListContext)!
  console.log(session)
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuId = useId();
  const closeMenu = () => setIsMenuOpen(false);
  
  
const [mounted, setMounted] = useState(false);
// eslint-disable-next-line react-hooks/set-state-in-effect
useEffect(() => setMounted(true), []);
const isLoading = !mounted || status === "loading";
const cartCount = mounted ? numOfCartItems : 0;
const wishCount = mounted ? numOfWishList : 0;

const headerRef = useRef<HTMLElement>(null);

useEffect(() => {
  if (!isMenuOpen) return;
  const handleClick = (e: PointerEvent) => {
    if (!headerRef.current?.contains(e.target as Node)) closeMenu();
  };
  document.addEventListener("pointerdown", handleClick);
  return () => document.removeEventListener("pointerdown", handleClick);
}, [isMenuOpen]);


  return (
    <header ref={headerRef} className="sticky top-0 z-40 w-full border-b py-1 border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-4">
        {/* Main row */}
        <div className="flex h-16 items-center gap-4 lg:gap-6">
          <Logo />
          <SearchForm className="hidden max-w-xl flex-1 lg:block" />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7 text-sm font-medium">
              <Link
                href={"/"}
                className="text-[15px] text-black hover:text-green-600"
              >
                Home
              </Link>
              <Link
                href={"/products"}
                className="text-[15px] text-black hover:text-green-600"
              >
                Shop
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger className="text-[15px] bg-transparent shadow-none hover:bg-transparent flex items-center gap-2 text-black hover:text-green-600">
                  Categories
                  <ChevronDown size={19} strokeWidth={2.5} />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-45 mt-1">
                  <DropdownMenuGroup>
                      <Link href="/categories">
                    <DropdownMenuItem className="my-1 text-[16px] data-highlighted:text-green-600 data-highlighted:bg-green-100">
                      All Categories
                    </DropdownMenuItem>
                      </Link>
                      <Link href="/categories/electronics">
                    <DropdownMenuItem className="my-1 text-[16px] data-highlighted:text-green-600 data-highlighted:bg-green-100">
                      Electronics
                    </DropdownMenuItem>
                    </Link>
                    <Link href="/categories/menfashion">
                    <DropdownMenuItem className="my-1 text-[16px] data-highlighted:text-green-600 data-highlighted:bg-green-100">
                      Men&apos;s Fashion
                    </DropdownMenuItem>
                    </Link>
                    <Link href="/categories/womenfashion">
                    <DropdownMenuItem className="my-1 text-[16px] data-highlighted:text-green-600 data-highlighted:bg-green-100">
                      Women&apos;s Fashion
                    </DropdownMenuItem>
                    </Link>
                    <Link href="/categories/beautyandhealth">
                    <DropdownMenuItem className="my-1 text-[16px] data-highlighted:text-green-600 data-highlighted:bg-green-100">
                      Beauty & Health
                    </DropdownMenuItem>
                    </Link>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
              <Link
                href={"/brands"}
                className="text-[15px] text-black hover:text-green-600"
              >
                Brands
              </Link>
            </ul>
          </nav>
          <Link
            className="hidden lg:flex items-center gap-3 pr-3 mr-2 border-r border-gray-200 hover:opacity-80 transition-opacity"
            href="/contact"
          >
            <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
              <Headset
                strokeWidth={2.5}
                className="rounded-full p-2.5 w-10 h-10 text-green-700 bg-green-200 text-[18px]"
              />
            </div>
            <div className="text-xs">
              <div className="text-gray-400">Support</div>
              <div className="font-semibold text-gray-700">24/7 Help</div>
            </div>
          </Link>
          <div className="ml-auto flex items-center gap-1 lg:gap-3">
            <Link
                href="/allorders"
                aria-label="Orders"
                className={`flex-col items-center gap-0.5 rounded-md p-2 text-gray-700 transition-colors hover:text-green-600 xl:px-1 xl:py-0 hidden lg:flex ms-3`}
              >
                <Package aria-hidden="true" className="size-5" />
                <span className="hidden items-center text-[11px] leading-none xl:block">
                  Orders
                </span>
              </Link>
            <Link
                href="/wishlist"
                aria-label="Orders"
                className={` rounded-md p-2 text-gray-700 transition-colors hover:text-green-600 xl:px-1 xl:py-0 hidden lg:flex ms-3`}
              >
                <div className="relative flex flex-col items-center gap-0.5">
                <Heart aria-hidden="true" className="size-5 mx-auto" />
                <span className="hidden items-center text-[11px] leading-none xl:block">
                  Wishlist
                </span>
                {numOfWishList>0 &&
                  <Badge
                  variant="default"
                  className="absolute -top-2 -right-1 flex size-5 items-center justify-center rounded-full border-2 border-white bg-red-600 p-0 text-[10px] text-white"
                >
                  {numOfWishList}
                </Badge>
                }
                </div>
              </Link>
            <Link
                href="/cart"
                aria-label="Cart"
                className={`flex-col items-center gap-0.5 rounded-md p-2 text-gray-700 transition-colors hover:text-green-600 xl:px-1 xl:py-0 hidden lg:flex mx-3`}
              >
                <div className="relative flex flex-col items-center gap-0.5">
                <ShoppingCart aria-hidden="true" className="size-5 mx-auto" />
                <span className="hidden items-center text-[11px] leading-none xl:block">
                  Cart
                </span>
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
            {/* <>
            {session.status==="loading"?<Spinner/>:session.status==="authenticated"?<ProfileInformation/>:<>
            <Link
              href="/login"
              className="hidden items-center gap-1.5 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 sm:flex ms-3"
            >
              <User aria-hidden="true" className="size-4" />
              Sign In
            </Link>
            </>
            }
            </> */}
              {isLoading ? (
                <Spinner />
              ) : status === "authenticated" ? (
                <ProfileInformation />
              ) : (
                <Link
                  href="/login"
                  className="hidden items-center gap-1.5 rounded-full bg-green-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-green-700 sm:flex ms-3"
                >
                  <User aria-hidden="true" className="size-4" />
                  Sign In
                </Link>
              )}
            <Button
              // type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls={menuId}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="rounded-md p-2 text-green-600 transition-colors hover:text-green-700 lg:hidden"
            >
              {isMenuOpen ? (
                <X aria-hidden="true" className="size-6" />
              ) : (
                <Menu aria-hidden="true" className="size-6" />
              )}
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div id={menuId} className="border-t border-gray-200 lg:hidden">
          <nav aria-label="Mobile" className="container mx-auto px-4 py-3">
            <SearchForm className="mb-3" onSubmit={closeMenu} />
            <ul className="flex flex-col text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    // aria-current={isActive(link.href) ? "page" : undefined}
                    className={`flex items-center justify-between rounded-md px-2 py-2.5 transition-colors hover:bg-gray-50 hover:text-green-600 `}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* <ul className="mt-2 flex flex-col border-t border-gray-200 pt-2 text-sm font-medium">
              <Link
              onClick={closeMenu}
                href="/allorders"
                aria-label="Orders"
                className={`flex items-center gap-3 rounded-md px-2 py-2.5 text-gray-700 transition-colors hover:bg-gray-50 hover:text-green-600`}
              >
                <Package aria-hidden="true" className="size-5" />
                <span className="items-center text-[16px] leading-none xl:block">
                  Orders
                </span>
              </Link>
            <Link
            onClick={closeMenu}
                href="/wishlist"
                aria-label="Orders"
                className={`flex flex-row items-center gap-2 rounded-md px-2 py-2.5 text-gray-700 transition-colors hover:bg-gray-50 hover:text-green-600`}
              >
                <div className="relative flex flex-row items-center gap-3">
                <Heart aria-hidden="true" className="size-5 mx-auto" />
                <span className="items-center text-[16px] leading-none xl:block">
                  Wishlist
                </span>
                {numOfWishList>0 &&
                  <Badge
                  variant="default"
                  className="absolute -top-2 right-16 flex size-5 items-center justify-center rounded-full border-2 border-white bg-red-600 p-0 text-[10px] text-white"
                >
                  {numOfWishList}
                </Badge>
                }
                </div>
              </Link>
            <Link
            onClick={closeMenu}
                href="/cart"
                aria-label="Cart"
                className={`flex items-center gap-2 rounded-md px-2 py-2.5 text-gray-700 transition-colors hover:bg-gray-50 hover:text-green-600`}
              >
                <div className="relative flex flex-row items-center gap-3">
                <ShoppingCart aria-hidden="true" className="size-5 mx-auto" />
                <span className=" items-center text-[16px] leading-none xl:block">
                  Cart
                </span>
                {numOfCartItems > 0 && 
                <Badge
                  variant="default"
                  className="absolute -top-2.5 right-9 flex size-5 items-center justify-center rounded-full border-2 border-white bg-green-600 p-0 text-[10px] text-white"
                >
                  {numOfCartItems}
                </Badge>
                }
                </div>
              </Link>
            </ul> */}
            {!isLoading && status !== "authenticated" && (
              <div className="mt-2 border-t border-gray-200 pt-3">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700"
                >
                  <User aria-hidden="true" className="size-4" />
                  Sign In
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
