// Shows 2 placeholder cards on mobile, 6 on medium screens and 10 on large screens (two full rows)
const SKELETON_COUNT = 10;

const visibilityByIndex = (index: number) => {
  if (index >= 6) return "hidden lg:block";
  if (index >= 2) return "hidden md:block";
  return "";
};

export default function FeaturedProductsSkeleton() {
  return (
    <section
      aria-labelledby="featured-products-skeleton-heading"
      className="w-full bg-white py-8 sm:py-10"
    >
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center gap-3 sm:mb-8">
          <span aria-hidden="true" className="h-7 w-1.5 shrink-0 rounded-full bg-green-600 sm:h-8" />
          <h2
            id="featured-products-skeleton-heading"
            className="text-2xl font-bold text-slate-900 sm:text-3xl"
          >
            Featured <span className="text-green-600">Products</span>
          </h2>
        </div>

        <div role="status" aria-live="polite">
          <span className="sr-only">Loading featured products…</span>

          {/* Same grid as FeaturedProducts: 1 card on mobile, 3 on medium screens, 5 on large screens */}
          <ul
            aria-hidden="true"
            className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5"
          >
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <li key={index} className={`min-w-0 ${visibilityByIndex(index)}`}>
                <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm motion-safe:animate-pulse">
                  {/* Image */}
                  <div className="mb-4 h-60 w-full rounded-lg bg-gray-100 md:aspect-square md:h-auto" />

                  {/* Action buttons */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                    <span className="size-8 rounded-full bg-gray-200" />
                    <span className="size-8 rounded-full bg-gray-200" />
                    <span className="size-8 rounded-full bg-gray-200" />
                  </div>

                  {/* Category */}
                  <span className="h-3 w-1/3 rounded bg-gray-200" />

                  {/* Title: two lines, same height as the real clamped title */}
                  <div className="mt-1 flex min-h-10 flex-col justify-center gap-2">
                    <span className="h-3.5 w-full rounded bg-gray-200" />
                    <span className="h-3.5 w-2/3 rounded bg-gray-200" />
                  </div>

                  {/* Rating */}
                  <span className="mt-2 h-3.5 w-28 rounded bg-gray-200" />

                  {/* Price and add-to-cart */}
                  <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <span className="h-5 w-24 rounded bg-gray-200" />
                    <span className="size-10 shrink-0 rounded-full bg-green-100" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
