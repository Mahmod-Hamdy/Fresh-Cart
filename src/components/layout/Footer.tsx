import type { SVGProps } from "react";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { CreditCard, Mail, MapPin, Phone,Headset,RotateCcw,ShieldCheck,Truck, ShoppingCart, LucideIcon } from "lucide-react";

// Contact details: phone and email match the TopBar; the address is a placeholder to replace
const PHONE_DISPLAY = "+20 100 682 6497";
const PHONE_HREF = "tel:+201006826497";
const SUPPORT_EMAIL = "support@freshcart.com";
const ADDRESS = "123 Example Street, Cairo, Egypt";

const benefits: { title: string; description: string; icon: LucideIcon }[] = [
  { title: "Free Shipping", description: "On orders over 500 EGP", icon: Truck },
  { title: "Easy Returns", description: "14-day return policy", icon: RotateCcw },
  { title: "Secure Payment", description: "100% secure checkout", icon: ShieldCheck },
  { title: "24/7 Support", description: "Contact us anytime", icon: Headset },
];

const linkColumns = [
  {
    title: "Shop",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "Brands", href: "/brands" },
      { label: "Electronics", href: "/categories/electronics" },
      { label: "Men's Fashion", href: "/categories/mens-fashion" },
      { label: "Women's Fashion", href: "/categories/womens-fashion" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "My Account", href: "/account" },
      { label: "Order History", href: "/orders" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping Cart", href: "/cart" },
      { label: "Sign In", href: "/login" },
      { label: "Create Account", href: "/signup" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact Us", href: "/contactus" },
      { label: "Help Center", href: "/help" },
      { label: "Shipping Info", href: "/shipping" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Track Order", href: "/orders" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacypolicy" },
      { label: "Terms of Service", href: "/termsofservices" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
];

const paymentMethods = ["Visa", "Mastercard", "PayPal", "Cash on Delivery"];

// lucide-react no longer ships brand icons, so these are small inline SVGs in the same stroke style
type IconProps = SVGProps<SVGSVGElement>;

const iconDefaults: IconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

function FacebookIcon(props: IconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function XIcon(props: IconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <path d="M4 4l11.733 16H20L8.267 4z" />
      <path d="M4 20l6.768-6.768M20 4l-6.768 6.768" />
    </svg>
  );
}

function YoutubeIcon(props: IconProps) {
  return (
    <svg {...iconDefaults} {...props}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

// Placeholder profile URLs: replace with the store's real accounts
const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "X (Twitter)", href: "https://x.com", icon: XIcon },
  { label: "YouTube", href: "https://youtube.com", icon: YoutubeIcon },
];

const focusRing =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500";

// Cache Components doesn't allow new Date() during prerender unless the value is cached
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    
    <footer className="mt-auto w-full bg-slate-900 text-sm text-gray-400">
      {/* Benefits strip */}
      <section aria-label="Store benefits" className="border-t border-green-100 bg-green-50">
        <ul className="container mx-auto grid grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex items-center gap-3 sm:justify-center">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-green-600 shadow-sm">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-slate-900">{title}</p>
                <p className="text-xs text-gray-500">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-6">
          {/* Brand and contact */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <Link
              href="/"
              aria-label="FreshCart home"
              className={`inline-flex items-center gap-2 text-green-500 ${focusRing}`}
            >
              <ShoppingCart aria-hidden="true" className="size-7" />
              <span className="text-2xl font-bold tracking-tight">
                Fresh <span className="text-white">Cart</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm leading-relaxed">
              Your one-stop shop for fresh groceries, fashion, electronics and
              more, delivered fast to your door.
            </p>

            <address className="mt-5 space-y-2.5 not-italic">
              <a
                href={PHONE_HREF}
                className={`flex w-fit items-center gap-2 transition-colors hover:text-green-500 ${focusRing}`}
              >
                <Phone aria-hidden="true" className="size-4 shrink-0 text-green-500" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className={`flex w-fit items-center gap-2 transition-colors hover:text-green-500 ${focusRing}`}
              >
                <Mail aria-hidden="true" className="size-4 shrink-0 text-green-500" />
                {SUPPORT_EMAIL}
              </a>
              <p className="flex items-start gap-2">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-green-500" />
                {ADDRESS}
              </p>
            </address>

            <ul className="mt-6 flex items-center gap-3" aria-label="Social media">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`FreshCart on ${label}`}
                    className="flex size-9 items-center justify-center rounded-full bg-slate-800 text-gray-300 transition-colors hover:bg-green-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {linkColumns.map((column) => (
            <nav key={column.title} aria-labelledby={`footer-${column.title}`}>
              <h2
                id={`footer-${column.title}`}
                className="text-sm font-semibold text-white"
              >
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={`transition-colors hover:text-green-500 ${focusRing}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* Copyright row */}
      <div className="border-t border-slate-800">
        <div className="container mx-auto flex flex-col items-center gap-4 px-4 py-5 text-xs sm:flex-row sm:justify-between">
          <p className="text-center sm:text-left">
            &copy; <CopyrightYear /> FreshCart. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="sr-only">We accept:</span>
            <CreditCard aria-hidden="true" className="size-4 text-gray-500" />
            <ul className="flex flex-wrap items-center justify-center gap-2">
              {paymentMethods.map((method) => (
                <li
                  key={method}
                  className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 font-medium text-gray-300"
                >
                  {method}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
