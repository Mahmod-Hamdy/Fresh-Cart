import type { Metadata } from "next";
import { ShieldCheck, Star, Truck, type LucideIcon } from "lucide-react";

import RegisterForm from "@/components/sign up/Registeration Form/RegisterForm";

export const metadata: Metadata = {
  title: "Sign Up | Fresh Cart",
  description: "Create your FreshCart account and get fresh groceries delivered to your door.",
};

const benefits: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Premium Quality",
    description: "Premium quality products sourced from trusted suppliers.",
    icon: Star,
  },
  {
    title: "Fast Delivery",
    description: "Same-day delivery available in most areas",
    icon: Truck,
  },
  {
    title: "Secure Shopping",
    description: "Your data and payments are completely secure",
    icon: ShieldCheck,
  },
];

// Illustrated boy avatar (no local avatar asset exists in the project)
function BoyAvatar() {
  return (
    <svg
      viewBox="0 0 64 64"
      role="img"
      aria-label="Mahmoud Hamdy Badawy avatar"
      className="size-12 shrink-0 rounded-full"
    >
      <circle cx="32" cy="32" r="32" fill="#DCFCE7" />
      <path d="M12 60c2-11 10-16 20-16s18 5 20 16a32 32 0 0 1-40 0Z" fill="#16A34A" />
      <path d="M27 40h10v6a5 5 0 0 1-10 0Z" fill="#E0AC85" />
      <ellipse cx="32" cy="28" rx="11" ry="12.5" fill="#F1C27D" />
      <ellipse cx="20.5" cy="29" rx="2" ry="3" fill="#E0AC85" />
      <ellipse cx="43.5" cy="29" rx="2" ry="3" fill="#E0AC85" />
      <path
        d="M20.5 27c-1.5-9 4-15 11.5-15s13.5 5 11.5 15c-1.5-4-4-6.5-7-7.5-3 2.5-8.5 3.5-14 2.5-1 1.5-1.6 3.2-2 5Z"
        fill="#3B2314"
      />
      <circle cx="27.5" cy="29" r="1.4" fill="#2D1B10" />
      <circle cx="36.5" cy="29" r="1.4" fill="#2D1B10" />
      <path
        d="M28.5 34.5c2 1.8 5 1.8 7 0"
        stroke="#9A5B3C"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function SignupPage() {
  return (
    <main className="w-full flex-1 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        {/* Intro column */}
        <section aria-labelledby="signup-welcome">
          <h1
            id="signup-welcome"
            className="text-3xl font-bold text-gray-900 sm:text-4xl"
          >
            Welcome to <span className="text-green-600">FreshCart</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-gray-600 sm:text-lg">
            Join thousands of happy customers who enjoy fresh groceries delivered right to
            their doorstep.
          </p>

          <ul className="mt-8 space-y-6">
            {benefits.map(({ title, description, icon: Icon }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                  <p className="text-sm text-gray-600 sm:text-base">{description}</p>
                </div>
              </li>
            ))}
          </ul>

          <figure className="mt-8 rounded-2xl bg-white p-5 shadow-md ring-1 ring-gray-100 sm:p-6">
            <div className="flex items-center gap-4">
              <BoyAvatar />
              <div>
                <figcaption className="font-semibold text-gray-900">
                  Mahmoud Hamdy Badawy
                </figcaption>
                <div className="mt-1 flex gap-0.5" role="img" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className="size-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
              </div>
            </div>
            <blockquote className="mt-4 text-gray-600 italic">
              &ldquo;FreshCart has transformed my shopping experience. The quality of the
              products is outstanding, and the delivery is always on time. Highly
              recommend!&rdquo;
            </blockquote>
          </figure>
        </section>

        {/* Form column */}
        <section aria-labelledby="signup-title" className="w-full">
          <div className="mx-auto w-full max-w-xl rounded-2xl bg-white px-5 py-8 shadow-lg ring-1 ring-gray-100 sm:px-8 sm:py-10">
            <div className="text-center">
              <h2 id="signup-title" className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Create Your Account
              </h2>
              <p className="mt-2 text-gray-600">Start your fresh journey with us today</p>
            </div>
            <RegisterForm />
          </div>
        </section>
      </div>
    </main>
  );
}
