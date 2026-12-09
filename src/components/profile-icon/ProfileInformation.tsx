"use client"
import Link from "next/link";
import {
  Heart,
  LogOut,
  MapPin,
  Package,
  User,
  type LucideIcon,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut, useSession } from "next-auth/react";

type MenuItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const menuItems: MenuItem[] = [
  { label: "My Profile", href: "/profile", icon: User },
  { label: "My Orders", href: "/allorders", icon: Package },
  { label: "My Wishlist", href: "/wishlist", icon: Heart },
  { label: "Addresses", href: "/addresses", icon: MapPin },
];


// shadcn DropdownMenu (Base UI) closes on outside click, Esc and item select.
export default function ProfileInformation() {
  const session= useSession();
  function signOutForUser(){
    signOut({redirect:true , callbackUrl:"/login"})
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open profile menu"
        className="flex cursor-pointer flex-col items-center gap-0.5 rounded-md p-2 text-gray-700 transition-colors outline-none hover:text-green-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 data-popup-open:text-green-600 xl:px-1 xl:py-0"
      >
        <User aria-hidden="true" className="size-5" />
        <span className="hidden text-[11px] leading-none xl:block">Account</span>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-[min(16rem,calc(100vw-2rem))] rounded-xl bg-white p-0 shadow-none ring-1 ring-gray-100"
      >
        {/* User header */}
        <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
            <User aria-hidden="true" className="size-5" />
          </span>
          <div className="min-w-0">
            <p
              className="truncate text-sm font-semibold text-gray-800"
            >
              {session.data?.user?.name}
            </p>
            <p className="truncate text-xs text-gray-400" >
              {session.data?.user?.email}
            </p>
          </div>
        </div>

        {/* Menu items */}
        <div className="flex flex-col gap-0.5 p-2">
          {menuItems.map(({ label, href, icon: Icon }) => (
            <DropdownMenuItem
              key={href}
              render={<Link href={href} />}
              className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-600 focus:bg-gray-50 focus:text-green-600"
            >
              <Icon aria-hidden="true" className="size-4 shrink-0 text-gray-400" />
              {label}
            </DropdownMenuItem>
          ))}

          <DropdownMenuSeparator className="mx-0 my-2 bg-gray-100" />

          {/* next-auth v4 built-in sign-out route */}
          <DropdownMenuItem
            onClick={signOutForUser}
            // render={<Link href="/api/auth/signout" />}
            className="cursor-pointer gap-3 rounded-lg px-3 py-2.5 text-sm text-red-500 focus:bg-red-50 focus:text-red-500"
          >
            <LogOut aria-hidden="true" className="size-4 shrink-0" />
            Sign Out
          </DropdownMenuItem>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
