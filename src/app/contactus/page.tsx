import type { Metadata } from "next";
import type { ReactNode, SVGProps } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ChevronDown,
  CircleQuestionMark,
  Clock,
  Headset,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | FreshCart",
  description:
    "We'd love to hear from you. Get in touch with the FreshCart team.",
};

/* ----------------------------- Social icons ----------------------------- */
// lucide-react v1 ships no brand icons, so these are small inline SVGs.

type IconProps = SVGProps<SVGSVGElement>;

function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14A28 28 0 0 0 14.64 2C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z" />
    </svg>
  );
}

function TwitterIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.1 4.79a4.28 4.28 0 0 0 1.33 5.71 4.27 4.27 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.29 4.29 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54a12.11 12.11 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2l-.01-.55A8.7 8.7 0 0 0 22.46 6z" />
    </svg>
  );
}

function InstagramIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

function LinkedinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91z" />
    </svg>
  );
}

/* --------------------------------- Data --------------------------------- */

type ContactInfo = {
  title: string;
  icon: LucideIcon;
  lines: string[];
  link?: { label: string; href: string };
};

const contactInfo: ContactInfo[] = [
  {
    title: "Phone",
    icon: Phone,
    lines: ["Mon-Fri from 8am to 6pm"],
    link: { label: "+1 (800) 123-4567", href: "tel:+18001234567" },
  },
  {
    title: "Email",
    icon: Mail,
    lines: ["We'll respond within 24 hours"],
    link: { label: "support@freshcart.com", href: "mailto:support@freshcart.com" },
  },
  {
    title: "Office",
    icon: MapPin,
    lines: ["123 Commerce Street", "New York, NY 10001", "United States"],
  },
  {
    title: "Business Hours",
    icon: Clock,
    lines: [
      "Monday - Friday: 8am - 6pm",
      "Saturday: 9am - 4pm",
      "Sunday: Closed",
    ],
  },
];

// Placeholder profile URLs: replace with the store's real accounts
const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "Twitter", href: "https://twitter.com", icon: TwitterIcon },
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedinIcon },
];

const subjects = [
  "General Inquiry",
  "Order Support",
  "Shipping & Delivery",
  "Returns & Refunds",
  "Other",
];

/* ------------------------------ UI helpers ------------------------------ */

const cardClass =
  "rounded-2xl border border-gray-100 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)]";

const fieldClass =
  "block w-full min-w-0 rounded-xl border border-gray-200 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20";

const labelClass = "mb-2 block text-sm font-medium text-gray-800";

function IconBox({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
      {children}
    </span>
  );
}

/* --------------------------------- Page --------------------------------- */

export default function ContactUsPage() {
  return (
    <main className="w-full flex-1 bg-gray-50/60">
      {/* Hero */}
      <section
        aria-labelledby="contact-heading"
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
                Contact Us
              </li>
            </ol>
          </nav>

          <div className="mt-5 flex items-center gap-4 sm:mt-6 sm:gap-5">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 shadow-lg ring-1 ring-white/25 backdrop-blur-sm sm:size-16">
              <Headset aria-hidden="true" className="size-7 text-white sm:size-8" />
            </span>
            <div className="min-w-0">
              <h1
                id="contact-heading"
                className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl"
              >
                Contact Us
              </h1>
              <p className="mt-1 text-sm text-white/90 sm:text-base">
                We&apos;d love to hear from you. Get in touch with our team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="container mx-auto px-4 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {/* Left column: contact info */}
          <aside aria-label="Contact information" className="flex min-w-0 flex-col gap-6">
            {contactInfo.map(({ title, icon: Icon, lines, link }) => (
              <div key={title} className={`${cardClass} flex gap-4 p-5 sm:p-6`}>
                <IconBox>
                  <Icon aria-hidden="true" className="size-5" />
                </IconBox>
                <div className="min-w-0">
                  <h2 className="font-semibold text-gray-900">{title}</h2>
                  <div className="mt-1 text-sm leading-relaxed text-gray-500">
                    {lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  {link && (
                    <a
                      href={link.href}
                      className="mt-2 inline-block break-all font-medium text-green-600 transition-colors hover:text-green-700 focus-visible:underline focus-visible:outline-none"
                    >
                      {link.label}
                    </a>
                  )}
                </div>
              </div>
            ))}

            <div className={`${cardClass} p-5 sm:p-6`}>
              <h2 className="font-semibold text-gray-900">Follow Us</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex size-11 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-green-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
                    >
                      <Icon className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right column: form + help */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-2">
            <section
              aria-labelledby="message-heading"
              className={`${cardClass} p-5 sm:p-8`}
            >
              <div className="flex items-center gap-4">
                <IconBox>
                  <Headset aria-hidden="true" className="size-5" />
                </IconBox>
                <div className="min-w-0">
                  <h2
                    id="message-heading"
                    className="text-lg font-bold text-gray-900 sm:text-xl"
                  >
                    Send us a Message
                  </h2>
                  <p className="text-sm text-gray-500">
                    Fill out the form and we&apos;ll get back to you
                  </p>
                </div>
              </div>

              <form className="mt-6 flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="contact-name" className={labelClass}>
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter Your Full Name"
                      required
                      className={fieldClass}
                    />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="contact-email" className={labelClass}>
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="Enter Your Email"
                      required
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className={labelClass}>
                    Subject
                  </label>
                  <div className="relative">
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      defaultValue=""
                      className={`${fieldClass} cursor-pointer appearance-none pr-10`}
                    >
                      <option value="" disabled>
                        Select a subject
                      </option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-gray-700"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="How can we help you?"
                    required
                    className={`${fieldClass} resize-y`}
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 sm:w-auto"
                  >
                    <Send aria-hidden="true" className="size-4" />
                    Send Message
                  </button>
                </div>
              </form>
            </section>

            {/* Quick help */}
            <section
              aria-labelledby="help-heading"
              className="flex gap-4 rounded-2xl border border-green-100 bg-green-50/70 p-5 sm:p-6"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-green-600 shadow-sm">
                <CircleQuestionMark aria-hidden="true" className="size-5" />
              </span>
              <div className="min-w-0">
                <h2 id="help-heading" className="font-semibold text-gray-900">
                  Looking for quick answers?
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  Check out our Help Center for frequently asked questions about
                  orders, shipping, returns, and more.
                </p>
                <Link
                  href="/help"
                  className="mt-3 inline-block text-sm font-medium text-green-600 transition-colors hover:text-green-700 focus-visible:underline focus-visible:outline-none"
                >
                  Visit Help Center &rarr;
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
