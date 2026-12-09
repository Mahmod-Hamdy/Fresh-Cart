import { Mail, Star } from "lucide-react";
import NewsletterForm from "./NewsletterForm";
import { appStoreLinks, newsletterPerks, type AppStoreLink } from "./newsletter.AppPromo";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400";

function StoreIcon({ store }: { store: AppStoreLink["store"] }) {
  if (store === "apple") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-6 shrink-0">
        <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0">
      <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
    </svg>
  );
}

export default function NewsletterAppPromo() {
  return (
    <section aria-labelledby="newsletter-heading" className="w-full py-8 sm:py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-green-100 bg-green-50/60 p-5 shadow-sm sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,24rem)] lg:gap-10 lg:p-10">
          {/* Newsletter */}
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-teal-500 to-green-600 text-white shadow-sm">
                <Mail aria-hidden="true" className="size-6" />
              </span>
              <div>
                <p className="text-xs font-bold tracking-wider text-green-600">NEWSLETTER</p>
                <p className="text-sm text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            <h2
              id="newsletter-heading"
              className="mt-5 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl lg:text-4xl"
            >
              Get the Freshest Updates <span className="text-green-600">Delivered Free</span>
            </h2>
            <p className="mt-3 text-sm text-gray-600 sm:text-base">
              Weekly recipes, seasonal offers &amp; exclusive member perks.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2 sm:gap-3">
              {newsletterPerks.map(({ label, icon: Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-green-100 bg-white py-1.5 pr-4 pl-1.5 text-sm font-medium text-slate-700 shadow-sm"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <Icon aria-hidden="true" className="size-3.5" />
                  </span>
                  {label}
                </li>
              ))}
            </ul>

            <NewsletterForm />
          </div>

          {/* Divider (desktop only) */}
          <div aria-hidden="true" className="hidden w-px bg-green-200 lg:block" />

          {/* Mobile app card */}
          <aside
            aria-labelledby="app-promo-heading"
            className="min-w-0 rounded-2xl bg-slate-900 p-6 text-white shadow-md sm:p-8"
          >
            <span className="inline-flex items-center rounded-full border border-green-500/60 px-3 py-1 text-xs font-semibold tracking-wider text-green-400">
              📱 MOBILE APP
            </span>
            <h3 id="app-promo-heading" className="mt-4 text-xl font-bold sm:text-2xl">
              Shop Faster on Our App
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Get app-exclusive deals &amp; 15% off your first order.
            </p>

            <ul className="mt-6 space-y-3">
              {appStoreLinks.map(({ store, caption, name, href }) => (
                <li key={store}>
                  <a
                    href={href}
                    className={`flex min-h-14 w-full items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2.5 transition-colors hover:bg-slate-700 motion-reduce:transition-none ${focusRing}`}
                  >
                    <StoreIcon store={store} />
                    <span className="flex flex-col text-left leading-tight">
                      <span className="text-[0.65rem] tracking-wider text-slate-400">{caption}</span>
                      <span className="text-base font-semibold">{name}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-300">
              <span role="img" aria-label="Rated 4.9 out of 5" className="flex gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden="true" className="size-4 fill-yellow-400 text-yellow-400" />
                ))}
              </span>
              <span>4.9 · 100K+ downloads</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
