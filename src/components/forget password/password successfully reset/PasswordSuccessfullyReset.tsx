import Link from "next/link";
import { Check } from "lucide-react";

export default function PasswordSuccessfullyReset() {
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-white px-5 py-8 text-center shadow-lg ring-1 ring-gray-100 sm:px-8 sm:py-10">
      {/* Wordmark */}
      <p className="text-3xl font-bold tracking-tight text-green-600">
        Fresh<span className="text-gray-900">Cart</span>
      </p>

      {/* Success icon */}
      <div
        aria-hidden="true"
        className="mx-auto mt-8 flex size-20 items-center justify-center rounded-full bg-green-100"
      >
        <Check className="size-10 text-green-600" strokeWidth={2.5} />
      </div>

      {/* Message */}
      <h2 id="reset-success-title" className="mt-6 text-2xl font-bold text-gray-900 sm:text-3xl">
        Password Reset!
      </h2>
      <p className="mx-auto mt-3 max-w-sm text-base wrap-break-word text-gray-600">
        Your password has been successfully reset. You can now sign in with your new password.
      </p>

      {/* Action */}
      <Link
        href="/login"
        className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl bg-green-600 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-green-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 motion-reduce:transition-none"
      >
        Back to Sign In
      </Link>
    </div>
  );
}
