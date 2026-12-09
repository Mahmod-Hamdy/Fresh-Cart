import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { promotionalOffers } from "./promotionalOffers";

export default function PromotionalOffers() {
  return (
    <section aria-label="Promotional offers" className="w-full bg-white py-8 sm:py-10">
      <ul className="container mx-auto grid grid-cols-1 gap-4 px-4 md:grid-cols-2 lg:gap-6">
        {promotionalOffers.map(
          ({ badge, title, description, discount, code, cta, gradientClassName, ctaClassName }) => (
            <li key={title}>
              <article
                className={`relative isolate flex h-full flex-col items-start overflow-hidden rounded-2xl p-6 text-white shadow-sm sm:p-8 ${gradientClassName}`}
              >
                {/* Decorative circles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-white/10 sm:size-56"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -left-20 -z-10 size-44 rounded-full bg-white/10 sm:size-52"
                />

                <span className="inline-flex items-center rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm sm:text-sm">
                  {badge}
                </span>

                <h3 className="mt-4 text-xl font-bold sm:text-2xl lg:text-3xl">{title}</h3>
                <p className="mt-2 text-sm text-white/90 sm:text-base">{description}</p>

                <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">{discount}</span>
                  <span className="text-xs text-white/90 sm:text-sm">
                    Use code: <strong className="font-bold text-white">{code}</strong>
                  </span>
                </p>

                <Link
                  href={cta.href}
                  aria-label={`${cta.label}: ${title}, ${discount} with code ${code}`}
                  className={`mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${ctaClassName}`}
                >
                  {cta.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </article>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
