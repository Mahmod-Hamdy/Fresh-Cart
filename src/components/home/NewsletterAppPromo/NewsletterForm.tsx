"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

type Status = "idle" | "invalid" | "submitted" | "error";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600";

export default function NewsletterForm() {
  const inputId = useId();
  const messageId = useId();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus("invalid");
      form.querySelector("input")?.focus();
      return;
    }
    const email = new FormData(form).get("email");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(response.ok ? "submitted" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-6">
      <label htmlFor={inputId} className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={status === "invalid"}
          aria-describedby={status !== "idle" ? messageId : undefined}
          onChange={() => status !== "idle" && setStatus("idle")}
          className="h-12 w-full min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-gray-400 focus:border-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/30 aria-invalid:border-red-500"
        />
        <button
          type="submit"
          className={`inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-green-600 px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-green-700 motion-reduce:transition-none ${focusRing}`}
        >
          Subscribe
          <ArrowRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      <p id={messageId} role="status" aria-live="polite" className="mt-2 min-h-5 text-sm">
        {status === "invalid" && (
          <span className="text-red-600">Please enter a valid email address.</span>
        )}
        {status === "submitted" && (
          <span className="text-green-700">
            Thanks for subscribing!
          </span>
        )}
        {status === "error" && (
          <span className="text-red-600">We couldn&apos;t subscribe you right now. Please try again later.</span>
        )}
      </p>

      <p className="mt-1 text-xs text-gray-500">✨ Unsubscribe anytime. No spam, ever.</p>
    </form>
  );
}
