"use client";

import Link from "next/link";
import { ArrowLeft, KeyRound, Lock, Mail, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { emailSchema, EmailValue } from "@/lib/Schemas/forget password/emailSchema";
// import { FieldError } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import { postForgetPassword } from "@/services/forget password/postForgetPassword.services";
import { toast } from "sonner";

const steps: { label: string; icon: LucideIcon }[] = [
  { label: "Email", icon: Mail },
  { label: "Reset code", icon: KeyRound },
  { label: "New password", icon: Lock },
];

const activeStep = 0;

const inputClass =
  "h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/30";

  function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function Email({onSuccess,defaultEmail}:{onSuccess:(email: string)=>void,defaultEmail:string}) {
    const{register,handleSubmit,formState:{errors,isSubmitting}} =useForm<EmailValue>({
        resolver:zodResolver(emailSchema),
        mode:"all",
        defaultValues:{
        email:defaultEmail
        },
    })
    async function userEmail(value:EmailValue){
        try {
            const response = await postForgetPassword(value)
            console.log(response,"response of forgetpass")
            if (response.statusMsg === "success") {
    toast.success(response.message);
    onSuccess(value.email)
  } else {
    toast.error("There is no user register with this email address");
  }
} catch (error) {
            console.log(error)
        }
    }
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-white px-5 py-8 shadow-lg ring-1 ring-gray-100 sm:px-8 sm:py-10">
      {/* Header */}
      <div className="text-center">
        <p className="text-3xl font-bold tracking-tight text-green-600">
          Fresh<span className="text-gray-900">Cart</span>
        </p>
        <h2 id="forgot-title" className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
          Forgot Password?
        </h2>
        <p className="mt-2 text-gray-600">No worries, we&apos;ll send you a reset code</p>
      </div>

      {/* Progress indicator */}
      <ol aria-label="Password reset progress" className="mx-auto mt-8 flex max-w-xs items-center">
        {steps.map(({ label, icon: Icon }, index) => {
          const isActive = index === activeStep;
          const isDone = index < activeStep;
          return (
            <li
              key={label}
              aria-current={isActive ? "step" : undefined}
              className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""}`}
            >
              <span
                className={`flex size-11 shrink-0 items-center justify-center rounded-full ${
                  isActive || isDone
                    ? "bg-green-600 text-white shadow-md ring-4 ring-green-100"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <Icon aria-hidden="true" className="size-5" />
                <span className="sr-only">{label}</span>
              </span>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`mx-2 h-0.5 flex-1 rounded-full ${isDone ? "bg-green-600" : "bg-gray-200"}`}
                />
              )}
            </li>
          );
        })}
      </ol>

      {/* Form */}
      {/* No password-reset service exists yet; call it here once it does. */}
      <form noValidate onSubmit={handleSubmit(userEmail)} className="mt-8 space-y-6">
        {/* onSubmit={(event) => event.preventDefault()} */}
        <div>
          <label htmlFor="reset-email" className="mb-1.5 block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gray-400"
            />
            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              {...register("email")}
              className={inputClass}
            />
          </div>
            <div>
            <FieldError id="reset-email" message={errors.email?.message} />
            </div>
        </div>

        <Button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:text-white hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 motion-reduce:transition-none"
        >
            {isSubmitting ? (
            <>
              <Spinner data-icon="inline-start" />
              <span>Please wait</span>
            </>
          ) : (
            <>
          Send Reset Code
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm font-medium text-green-600 hover:underline"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to Sign In
        </Link>
      </div>

      <p className="mt-6 border-t border-gray-100 pt-6 text-center text-sm text-gray-600">
        Remember your password?{" "}
        <Link href="/login" className="font-semibold text-green-600 hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
