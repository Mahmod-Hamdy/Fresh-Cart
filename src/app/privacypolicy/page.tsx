import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Cookie,
  Database,
  Lock,
  Mail,
  Share2,
  ShieldHalf,
  UserCheck,
  UserLock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | FreshCart",
  description:
    "Learn how FreshCart collects, uses, and protects your personal information.",
};

type Clause = { num?: string; label?: string; text: ReactNode };

type Article = {
  id: number;
  title: string;
  icon: LucideIcon;
  clauses: Clause[];
};

const articles: Article[] = [
  {
    id: 1,
    title: "Information We Collect",
    icon: Database,
    clauses: [
      { num: "1.1", label: "Personal Data:", text: "Name, email address, phone number, and shipping address." },
      { num: "1.2", label: "Payment Data:", text: "Credit card information processed securely through our payment providers." },
      { num: "1.3", label: "Technical Data:", text: "IP address, browser type, device information, and access times." },
      { num: "1.4", label: "Usage Data:", text: "Pages viewed, products browsed, and actions taken within our platform." },
    ],
  },
  {
    id: 2,
    title: "How We Use Your Information",
    icon: UserLock,
    clauses: [
      { num: "2.1", text: "To process and fulfill your orders." },
      { num: "2.2", text: "To send order confirmations and shipping updates." },
      { num: "2.3", text: "To provide customer support and respond to inquiries." },
      { num: "2.4", text: "To improve our products, services, and user experience." },
      { num: "2.5", text: "To send promotional communications (with your consent)." },
    ],
  },
  {
    id: 3,
    title: "Data Protection",
    icon: Lock,
    clauses: [
      { num: "3.1", text: "We implement industry-standard encryption (SSL/TLS) for all data transfers." },
      { num: "3.2", text: "Payment information is processed by PCI-compliant payment providers." },
      { num: "3.3", text: "We conduct regular security audits and vulnerability assessments." },
      { num: "3.4", text: "Access to personal data is restricted to authorized personnel only." },
    ],
  },
  {
    id: 4,
    title: "Information Sharing",
    icon: Share2,
    clauses: [
      { num: "4.1", text: "We do not sell, trade, or rent your personal information to third parties." },
      { num: "4.2", text: "We may share data with trusted service providers who assist in our operations." },
      { num: "4.3", text: "We may disclose information when required by law or to protect our rights." },
    ],
  },
  {
    id: 5,
    title: "Your Rights",
    icon: UserCheck,
    clauses: [
      { num: "5.1", label: "Access:", text: "Request a copy of your personal data." },
      { num: "5.2", label: "Rectification:", text: "Request correction of inaccurate data." },
      { num: "5.3", label: "Erasure:", text: "Request deletion of your personal data." },
      { num: "5.4", label: "Portability:", text: "Request your data in a portable format." },
      { num: "5.5", label: "Opt-out:", text: "Unsubscribe from marketing communications at any time." },
    ],
  },
  {
    id: 6,
    title: "Cookies",
    icon: Cookie,
    clauses: [
      { num: "6.1", text: "We use cookies to enhance your browsing experience and remember preferences." },
      { num: "6.2", text: "You can control cookie settings through your browser preferences." },
      { num: "6.3", text: "Disabling cookies may affect the functionality of certain features." },
    ],
  },
  {
    id: 7,
    title: "Data Retention",
    icon: Clock,
    clauses: [
      {
        text: "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. Account data is deleted within 30 days of account closure upon request.",
      },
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
            For questions about this Privacy Policy or to exercise your rights, contact
            our Data Protection Officer at{" "}
            <a
              href="mailto:privacy@freshcart.com"
              className="font-semibold text-green-600 break-all hover:underline"
            >
              privacy@freshcart.com
            </a>
          </>
        ),
      },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section
        aria-labelledby="privacy-heading"
        className="w-full overflow-hidden bg-linear-to-br from-green-600 via-green-500 to-green-400 text-white"
      >
        <div className="container mx-auto px-4 py-8 sm:py-10 lg:py-14">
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
                Privacy Policy
              </li>
            </ol>
          </nav>

          <div className="mt-5 flex items-center gap-4 sm:mt-6 sm:gap-6">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-lg shadow-green-900/10 ring-1 ring-white/25 backdrop-blur-sm sm:size-20">
              <ShieldHalf aria-hidden="true" className="size-7 text-white sm:size-10" />
            </span>
            <div className="min-w-0">
              <h1
                id="privacy-heading"
                className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              >
                Privacy Policy
              </h1>
              <p className="mt-1 text-sm text-white/85 sm:text-lg">
                Last updated: February 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 sm:py-10 lg:py-12">
        {/* Privacy notice */}
        <div
          role="note"
          className="flex items-start gap-3 rounded-2xl border border-green-200 bg-linear-to-r from-green-50 to-emerald-50/60 p-4 shadow-sm sm:gap-4 sm:p-8"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-green-500 shadow-md shadow-green-500/30 sm:size-12">
            <ShieldHalf aria-hidden="true" className="size-5 text-white sm:size-6" />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-green-900 sm:text-lg">
              Your Privacy Matters
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-green-800 sm:text-base">
              This Privacy Policy describes how FreshCart collects, uses, and protects
              your personal information when you use our services. We are committed to
              ensuring that your privacy is protected.
            </p>
          </div>
        </div>

        {/* Articles */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
          {articles.map(({ id, title, icon: Icon, clauses }) => (
            <article
              key={id}
              aria-labelledby={`article-${id}-title`}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-8"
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
                    className="mt-0.5 text-lg font-bold text-gray-900 sm:text-xl"
                  >
                    {title}
                  </h2>
                </div>
              </div>

              {clauses.length === 1 && !clauses[0].num ? (
                <p className="mt-5 text-sm leading-relaxed text-gray-600">
                  {clauses[0].text}
                </p>
              ) : (
                <ul className="mt-5 space-y-3">
                  {clauses.map((clause, i) => (
                    <li
                      key={clause.num ?? i}
                      className="flex items-start gap-3 text-sm leading-relaxed text-gray-600"
                    >
                      {clause.num && (
                        <span className="mt-0.5 shrink-0 rounded-md bg-green-50 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-green-600">
                          {clause.num}
                        </span>
                      )}
                      <span className="min-w-0">
                        {clause.label && (
                          <strong className="font-semibold text-gray-900">
                            {clause.label}
                          </strong>
                        )}{" "}
                        {clause.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>

        {/* Bottom links */}
        <div className="mt-10 flex flex-col gap-3 border-t border-gray-200 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gray-100 px-6 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-200 sm:text-base"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Home
          </Link>
          <Link
            href="/termsofservices"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-500/30 transition-colors hover:bg-green-600 sm:text-base"
          >
            View Terms of Service
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
