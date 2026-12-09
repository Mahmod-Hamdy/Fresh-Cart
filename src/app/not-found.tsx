import type { Metadata } from "next";
import Link from "next/link";
import {
  Apple,
  Carrot,
  Cherry,
  Croissant,
  Grape,
  House,
  Leaf,
  Milk,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import GoBackButton from "@/components/shared/GoBackButton";

export const metadata: Metadata = {
  title: "Page Not Found | Fresh Cart",
};

const popularLinks = [
  { label: "All Products", href: "/products" },
  { label: "Categories", href: "/categories" },
  { label: "Today's Deals", href: "/termsofservices" },
  { label: "Contact Us", href: "/contactus" },
];

// Kept to the outer edges and only shown on wide screens, so they never touch the content
const decorations: { icon: LucideIcon; className: string }[] = [
  { icon: Apple, className: "top-16 left-[6%] size-9 -rotate-12" },
  { icon: Carrot, className: "top-1/2 left-[4%] size-10 rotate-12" },
  { icon: Grape, className: "bottom-16 left-[9%] size-8" },
  { icon: Cherry, className: "top-20 right-[7%] size-9 rotate-6" },
  { icon: Milk, className: "top-1/2 right-[4%] size-9 -rotate-6" },
  { icon: Croissant, className: "bottom-20 right-[9%] size-10 rotate-12" },
  { icon: Leaf, className: "top-8 left-1/4 size-6 rotate-45" },
];

const buttonBase =
  "flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col bg-gray-50">
      <section
        aria-labelledby="not-found-title"
        className="relative overflow-hidden px-4 py-16 sm:py-20"
      >
        {/* Soft green glows */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 size-112 -translate-x-1/2 rounded-full bg-green-200/40 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 size-80 rounded-full bg-green-100/60 blur-3xl" />
          <div className="absolute -right-24 bottom-0 size-80 rounded-full bg-emerald-100/50 blur-3xl" />
        </div>

        {/* Grocery decorations */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden xl:block">
          {decorations.map(({ icon: Icon, className }, index) => (
            <Icon
              key={index}
              strokeWidth={1.5}
              className={`absolute text-green-600/15 ${className}`}
            />
          ))}
        </div>

        <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
          {/* Illustration */}
          <div className="relative">
            <div className="flex size-40 items-center justify-center rounded-[2rem] border border-gray-100 bg-white shadow-xl shadow-green-900/5 sm:size-48">
              <span className="flex size-24 items-center justify-center rounded-full bg-green-50 sm:size-28">
                <ShoppingCart
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="size-12 text-green-600 sm:size-14"
                />
              </span>
            </div>
            <span className="absolute -top-4 -right-4 flex size-14 items-center justify-center rounded-full bg-green-600 text-base font-bold text-white shadow-lg shadow-green-600/30 ring-4 ring-white sm:size-16 sm:text-lg">
              404
            </span>
          </div>

          {/* Curved mark and dots */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 24"
            className="mt-5 h-6 w-28 text-green-600"
            fill="none"
          >
            <path
              d="M30 6 Q60 22 90 6"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.6"
            />
            <circle cx="16" cy="8" r="2.5" fill="currentColor" opacity="0.35" />
            <circle cx="104" cy="8" r="2.5" fill="currentColor" opacity="0.35" />
            <circle cx="60" cy="21" r="1.5" fill="currentColor" opacity="0.25" />
          </svg>

          <h1
            id="not-found-title"
            className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            Oops! Nothing Here
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-gray-500 sm:max-w-none">
            Looks like this page went out of stock!
            <br className="hidden sm:block" />{" "}
            Don&apos;t worry, there&apos;s plenty more fresh content to explore.
          </p>

          <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <Link
              href="/"
              className={`${buttonBase} bg-green-600 text-white shadow-md shadow-green-600/20 hover:bg-green-700`}
            >
              <House aria-hidden="true" className="size-4" />
              Go to Homepage
            </Link>
            <GoBackButton
              className={`${buttonBase} border border-gray-200 bg-white text-slate-700 shadow-sm hover:border-green-600 hover:text-green-600`}
            />
          </div>

          {/* Popular destinations */}
          <nav
            aria-labelledby="popular-destinations-title"
            className="mt-12 w-full max-w-xl rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6"
          >
            <h2
              id="popular-destinations-title"
              className="text-xs font-semibold tracking-[0.2em] text-gray-400"
            >
              POPULAR DESTINATIONS
            </h2>
            <ul className="mt-4 flex flex-wrap justify-center gap-2">
              {popularLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:border-green-600 hover:bg-green-50 hover:text-green-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </main>
  );
}
