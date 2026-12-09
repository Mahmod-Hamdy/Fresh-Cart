import { storeBenefits } from "./storeBenefits";

export default function StoreBenefits() {
  return (
    <section aria-label="Store benefits" className="w-full bg-gray-50 py-8 sm:py-10">
      <ul className="container mx-auto grid grid-cols-1 gap-4 px-4 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {storeBenefits.map(({ title, description, icon: Icon, iconClassName }) => (
          <li
            key={title}
            className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5"
          >
            <span
              className={`flex size-12 shrink-0 items-center justify-center rounded-full ${iconClassName}`}
            >
              <Icon aria-hidden="true" className="size-6" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">{title}</h3>
              <p className="mt-0.5 text-xs text-gray-500 sm:text-sm">{description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
