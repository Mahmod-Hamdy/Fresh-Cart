import type { Metadata } from "next";
import { Clock, ShieldCheck, Truck, type LucideIcon } from "lucide-react";

import LoginForm from "@/components/login/Login Form/LoginForm";

export const metadata: Metadata = {
  title: "Sign In | Fresh Cart",
  description: "Sign in to FreshCart to continue your fresh shopping experience.",
};

const highlights: { label: string; icon: LucideIcon }[] = [
  { label: "Free Delivery", icon: Truck },
  { label: "Secure Payment", icon: ShieldCheck },
  { label: "24/7 Support", icon: Clock },
];

// Grocery cart illustration (the project has no local image assets)
function CartIllustration() {
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label="Shopping cart full of fresh fruits and vegetables"
      className="h-auto w-full"
    >
      {/* Background */}
      <rect width="480" height="360" fill="#F0FDF4" />
      <circle cx="380" cy="70" r="90" fill="#DCFCE7" />
      <circle cx="70" cy="300" r="110" fill="#DCFCE7" />
      <ellipse cx="240" cy="318" rx="170" ry="14" fill="#BBF7D0" />

      {/* Produce piled in the cart */}
      <path d="M172 150c-6-40 4-70 14-88" stroke="#15803D" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M186 62c10-6 22-4 28 4-10 6-22 6-28-4Z" fill="#22C55E" />
      <path d="M196 150c4-34 18-58 34-70" stroke="#15803D" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M228 80c12-2 22 4 24 14-12 2-22-2-24-14Z" fill="#22C55E" />
      <circle cx="160" cy="150" r="30" fill="#EF4444" />
      <path d="M160 120c2-8 8-12 14-12" stroke="#15803D" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="150" cy="140" r="7" fill="#FCA5A5" />
      <circle cx="214" cy="140" r="34" fill="#F97316" />
      <circle cx="204" cy="128" r="7" fill="#FDBA74" />
      <circle cx="270" cy="132" r="26" fill="#16A34A" />
      <circle cx="292" cy="146" r="22" fill="#22C55E" />
      <circle cx="254" cy="150" r="20" fill="#4ADE80" />
      <path d="M306 160c10-46 40-70 62-74-4 24-24 58-62 74Z" fill="#FACC15" />
      <path d="M318 154c10-30 30-48 44-54" stroke="#EAB308" strokeWidth="3" fill="none" />
      <circle cx="336" cy="160" r="22" fill="#A855F7" />
      <circle cx="328" cy="152" r="5" fill="#D8B4FE" />
      <path d="M248 112c-2-10 2-18 8-22" stroke="#15803D" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Cart basket */}
      <path d="M118 166h268l-26 92H146Z" fill="#16A34A" />
      <path d="M118 166h268l-6 20H124Z" fill="#15803D" />
      <g stroke="#DCFCE7" strokeWidth="3" opacity="0.6">
        <path d="M180 192v56M220 192v56M260 192v56M300 192v56M340 192v56" />
        <path d="M136 212h236M142 234h224" />
      </g>

      {/* Cart frame and handle */}
      <path
        d="M60 120h34l30 158h226"
        stroke="#14532D"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="168" cy="300" r="16" fill="#14532D" />
      <circle cx="168" cy="300" r="6" fill="#F0FDF4" />
      <circle cx="324" cy="300" r="16" fill="#14532D" />
      <circle cx="324" cy="300" r="6" fill="#F0FDF4" />
    </svg>
  );
}

export const instant = false
// export default function LoginPage() {
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  
  return (
    <main className="w-full flex-1 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        {/* Illustration and intro */}
        <section aria-labelledby="login-intro" className="text-center">
          <div className="mx-auto max-w-xl overflow-hidden rounded-2xl shadow-lg">
            <CartIllustration />
          </div>

          <h1
            id="login-intro"
            className="mx-auto mt-8 max-w-xl text-2xl font-bold text-gray-900 sm:text-3xl"
          >
            FreshCart - Your One-Stop Shop for Fresh Products
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-gray-600 sm:text-lg">
            Join thousands of happy customers who trust FreshCart for their daily grocery
            needs
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {highlights.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-gray-600">
                <Icon aria-hidden="true" className="size-4 text-green-600" />
                {label}
              </li>
            ))}
          </ul>
        </section>

        {/* Login card */}
        <section aria-labelledby="login-title" className="w-full">
          <div className="mx-auto w-full max-w-xl rounded-2xl bg-white px-5 py-8 shadow-lg ring-1 ring-gray-100 sm:px-8 sm:py-10">
            <div className="text-center">
              <p className="text-3xl font-bold tracking-tight text-green-600">
                Fresh<span className="text-gray-900">Cart</span>
              </p>
              <h2 id="login-title" className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                Welcome Back!
              </h2>
              <p className="mt-2 text-gray-600">
                Sign in to continue your fresh shopping experience
              </p>
            </div>
            {/* <LoginForm /> */}
            <LoginForm oauthError={error} />
          </div>
        </section>
      </div>
    </main>
  );
}
