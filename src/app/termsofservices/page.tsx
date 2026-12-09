import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  CreditCard,
  FileText,
  Mail,
  RotateCcw,
  Scale,
  ShieldCheck,
  TriangleAlert,
  Truck,
  UserCheck,
  UserRound,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | FreshCart",
  description: "Read the terms and conditions for using FreshCart.",
};

type Clause = { num?: string; text: ReactNode };

type Article = {
  id: number;
  title: string;
  icon: LucideIcon;
  clauses: Clause[];
};

const articles: Article[] = [
  {
    id: 1,
    title: "Acceptance of Terms",
    icon: ShieldCheck,
    clauses: [
      { num: "1.1", text: "By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms." },
      { num: "1.2", text: "If you do not agree to these Terms, you must not access or use the Service." },
      { num: "1.3", text: "We reserve the right to modify these Terms at any time, and such modifications shall be effective immediately upon posting." },
    ],
  },
  {
    id: 2,
    title: "User Eligibility",
    icon: UserCheck,
    clauses: [
      { num: "2.1", text: "The Service is intended for users who are at least eighteen (18) years of age." },
      { num: "2.2", text: "By using the Service, you represent and warrant that you are of legal age to form a binding contract." },
      { num: "2.3", text: "If you are accessing the Service on behalf of a legal entity, you represent that you have the authority to bind such entity." },
    ],
  },
  {
    id: 3,
    title: "Account Registration",
    icon: UserRound,
    clauses: [
      { num: "3.1", text: "You may be required to create an account to access certain features of the Service." },
      { num: "3.2", text: "You agree to provide accurate, current, and complete information during registration." },
      { num: "3.3", text: "You are solely responsible for maintaining the confidentiality of your account credentials." },
      { num: "3.4", text: "You agree to notify us immediately of any unauthorized use of your account." },
    ],
  },
  {
    id: 4,
    title: "Orders and Payments",
    icon: CreditCard,
    clauses: [
      { num: "4.1", text: "All orders placed through the Service are subject to acceptance and availability." },
      { num: "4.2", text: "Prices are subject to change without notice prior to order confirmation." },
      { num: "4.3", text: "Payment must be made in full at the time of purchase through approved payment methods." },
      { num: "4.4", text: "We reserve the right to refuse or cancel any order at our sole discretion." },
    ],
  },
  {
    id: 5,
    title: "Shipping and Delivery",
    icon: Truck,
    clauses: [
      { num: "5.1", text: "Shipping times are estimates only and are not guaranteed." },
      { num: "5.2", text: "Risk of loss and title for items purchased pass to you upon delivery to the carrier." },
      { num: "5.3", text: "We are not responsible for delays caused by carriers, customs, or other factors beyond our control." },
    ],
  },
  {
    id: 6,
    title: "Returns and Refunds",
    icon: RotateCcw,
    clauses: [
      { num: "6.1", text: "Our return policy allows returns within 14 days of delivery for most items." },
      { num: "6.2", text: "Products must be unused and in original packaging." },
      { num: "6.3", text: "Refunds will be processed within 5–7 business days after receiving the returned item." },
    ],
  },
  {
    id: 7,
    title: "Limitation of Liability",
    icon: Scale,
    clauses: [
      { text: "To the maximum extent permitted by applicable law, FreshCart shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly." },
    ],
  },
  {
    id: 8,
    title: "Contact Us",
    icon: Mail,
    clauses: [
      {
        text: (
          <>
            If you have any questions about these Terms, please contact us at{" "}
            <a
              href="mailto:support@freshcart.com"
              className="font-semibold text-green-600 break-all hover:underline"
            >
              support@freshcart.com
            </a>
            .
          </>
        ),
      },
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section
        aria-labelledby="terms-heading"
        className="w-full overflow-hidden bg-linear-to-r from-green-600 via-green-500 to-emerald-400 text-white"
      >
        <div className="container mx-auto px-4 py-8 sm:py-10 lg:py-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-white/80">
              <li>
                <Link
                  href="/"
                  className="transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-white/60">
                /
              </li>
              <li aria-current="page" className="font-medium text-white">
                Terms of Service
              </li>
            </ol>
          </nav>

          <div className="mt-5 flex items-center gap-4 sm:mt-6 sm:gap-5">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/25 backdrop-blur-sm sm:size-16">
              <FileText aria-hidden="true" className="size-7 text-white sm:size-8" />
            </span>
            <div className="min-w-0">
              <h1
                id="terms-heading"
                className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
              >
                Terms of Service
              </h1>
              <p className="mt-1 text-sm text-white/85 sm:text-base">
                Last updated: February 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 sm:py-10 lg:py-12">
        {/* Important notice */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 sm:gap-4 sm:p-6"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 sm:size-11">
            <TriangleAlert aria-hidden="true" className="size-5 text-amber-600" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
              Important Notice
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-gray-600 sm:text-base">
              By accessing and using FreshCart, you accept and agree to be bound by the
              terms and provisions of this agreement. Please read these terms carefully
              before using our services.
            </p>
          </div>
        </div>

        {/* Articles */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
          {articles.map(({ id, title, icon: Icon, clauses }) => (
            <article
              key={id}
              aria-labelledby={`article-${id}-title`}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
            >
              <div className="flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-50">
                  <Icon aria-hidden="true" className="size-6 text-green-600" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-green-600">
                    Article {id}
                  </p>
                  <h2
                    id={`article-${id}-title`}
                    className="mt-0.5 text-lg font-bold text-gray-900"
                  >
                    {title}
                  </h2>
                </div>
              </div>

              <ul className="mt-4 space-y-3">
                {clauses.map((clause, i) => (
                  <li
                    key={clause.num ?? i}
                    className="flex gap-3 text-sm leading-relaxed text-gray-600"
                  >
                    {clause.num && (
                      <span className="shrink-0 font-semibold text-green-600">
                        {clause.num}
                      </span>
                    )}
                    <span className="min-w-0">{clause.text}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Bottom links */}
        <div className="mt-10 flex flex-col gap-3 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-100 px-5 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Home
          </Link>
          <Link
            href="/privacypolicy"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
          >
            View Privacy Policy
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
