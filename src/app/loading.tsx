import { ShoppingCart } from "lucide-react";

// Staggered so the dots fade in one after another
const dotDelays = ["", "motion-safe:delay-150", "motion-safe:delay-300"];

export default function Loading() {
  return (
    <main className="flex flex-1 items-center justify-center bg-gray-50 px-4 py-20 sm:py-28">
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center text-center"
      >
        {/* Cart mark */}
        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-3xl bg-green-100 motion-safe:animate-ping motion-safe:animation-duration-[1.8s]"
          />
          <div className="relative flex size-20 items-center justify-center rounded-3xl border border-gray-100 bg-white shadow-lg shadow-green-900/5 sm:size-24">
            <ShoppingCart
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-10 text-green-600 motion-safe:animate-bounce motion-safe:animation-duration-[1.4s] sm:size-12"
            />
          </div>
        </div>

        {/* Wordmark */}
        <p className="mt-6 text-2xl font-bold tracking-tight text-green-600 sm:text-[28px]">
          Fresh <span className="text-slate-900">Cart</span>
        </p>

        {/* Dots */}
        <div aria-hidden="true" className="mt-4 flex items-center gap-1.5">
          {dotDelays.map((delay, index) => (
            <span
              key={index}
              className={`size-2 rounded-full bg-green-600 motion-safe:animate-pulse motion-safe:animation-duration-[1.2s] ${delay}`}
            />
          ))}
        </div>

        <p className="mt-4 text-sm text-gray-500 sm:text-base">
          Preparing your fresh finds…
        </p>
      </div>
    </main>
  );
}
