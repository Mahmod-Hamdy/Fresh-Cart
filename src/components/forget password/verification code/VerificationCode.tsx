"use client";

import { ArrowLeft, Check, KeyRound, Lock, ShieldCheck, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { resetCodeSchema, ResetCodeValue } from "@/lib/Schemas/forget password/resetCodeSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Spinner } from "@/components/ui/spinner";
import { postVerifyResetCode } from "@/services/forget password/postVerifyResetCode.services";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { postForgetPassword } from "@/services/forget password/postForgetPassword.services";

type StepStatus = "done" | "active" | "pending";

const steps: { label: string; icon: LucideIcon; status: StepStatus }[] = [
  { label: "Email", icon: Check, status: "done" },
  { label: "Verification", icon: KeyRound, status: "active" },
  { label: "Password", icon: Lock, status: "pending" },
];

const stepCircleClass: Record<StepStatus, string> = {
  done: "bg-green-600 text-white shadow-md ring-4 ring-green-100",
  active: "bg-green-600 text-white shadow-md ring-4 ring-green-100",
  pending: "bg-gray-100 text-gray-400",
};

const inputClass =
  "h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-base tracking-[0.3em] text-gray-900 placeholder:text-sm placeholder:tracking-normal placeholder:text-gray-400 transition-colors focus:border-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/30";

type VerificationCodeProps = {
  /** Address the reset code was sent to. */
  email: string;
  onBack: () => void;
  onSuccess:()=>void
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}

export default function VerificationCode({ email,onBack,onSuccess}: VerificationCodeProps) {
  const [isResending, setIsResending] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const{register,handleSubmit,formState:{errors,isSubmitting}} =useForm<ResetCodeValue>({
    resolver:zodResolver(resetCodeSchema),
    mode:"all",
    defaultValues: {
      resetCode:""
    },
  })
  async function resetCodeForUser(value:ResetCodeValue){
    try {
      const response = await postVerifyResetCode(value)
      if(response.status==="Success"){
        toast.success("Code Verified!");
        onSuccess()
      }else{
        toast.error(response.message)
      }
    } catch (error) {
      console.log(error)
    }
  }
  async function handleResetPassword(){
    setIsResending(true)
    try {
      const response = await postForgetPassword({email})
      if (response.statusMsg === "success") {
      toast.success("A new code has been sent to your email");
      setSeconds(60)
    } else {
      toast.error(response.message);
    }
    } catch (error) {
      console.log(error)
    }finally {
    setIsResending(false);
  }
  }
  useEffect(() => {
  if (seconds === 0) return;   

  const timer = setTimeout(() => {
    setSeconds(seconds - 1);   
  }, 1000);

  return () => clearTimeout(timer);  
}, [seconds]);
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-white px-5 py-8 shadow-lg ring-1 ring-gray-100 sm:px-8 sm:py-10">
      {/* Header */}
      <div className="text-center">
        <p className="text-3xl font-bold tracking-tight text-green-600">
          Fresh<span className="text-gray-900">Cart</span>
        </p>
        <h2 id="verify-title" className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
          Check Your Email
        </h2>
        <p className="mt-2 text-gray-600">
          Enter the 6-digit code sent to{" "}
          <span className="font-medium break-all text-gray-900">{email}</span>
        </p>
      </div>

      {/* Progress indicator */}
      <ol aria-label="Password reset progress" className="mx-auto mt-8 flex max-w-xs items-center">
        {steps.map(({ label, icon: Icon, status }, index) => (
          <li
            key={label}
            aria-current={status === "active" ? "step" : undefined}
            className={`flex items-center ${index < steps.length - 1 ? "flex-1" : ""}`}
          >
            <span
              className={`flex size-11 shrink-0 items-center justify-center rounded-full ${stepCircleClass[status]}`}
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={status === "done" ? 3 : 2} />
              <span className="sr-only">
                {label} ({status === "done" ? "completed" : status === "active" ? "current" : "pending"})
              </span>
            </span>
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={`mx-2 h-0.5 flex-1 rounded-full ${status === "done" ? "bg-green-600" : "bg-gray-200"}`}
              />
            )}
          </li>
        ))}
      </ol>

      {/* Form */}
      {/* No verify-reset-code service exists yet; call it here once it does. */}
      <form onSubmit={handleSubmit(resetCodeForUser)} className="mt-8 space-y-6">
        <div>
          <label htmlFor="reset-code" className="mb-1.5 block text-sm font-medium text-gray-700">
            Verification Code
          </label>
          <div className="relative">
            <ShieldCheck
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gray-400"
            />
            <input
            {...register("resetCode")}
              id="reset-code"
              autoComplete="one-time-code"
              placeholder="Enter 6-digit code"
              aria-describedby="reset-code-help"
              className={inputClass}
            />
          </div>
          <div>
            <FieldError id="reset-code" message={errors.resetCode?.message} />
            </div>
        </div>

        <p id="reset-code-help" className="text-center text-sm text-gray-600">
          Didn&apos;t receive the code?{" "}
          {/* No resend service exists yet; attach its handler here. */}
          <Button
          onClick={handleResetPassword}
            type="button"
            disabled={isResending || seconds > 0}
            className="font-semibold cursor-pointer text-green-600 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
          >
            {isResending
    ? "Sending..."
    : seconds > 0
      ? `Resend in ${seconds}s`
      : "Resend Code"}
          </Button>
        </p>

        <Button
        disabled={isSubmitting}
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:text-white hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 motion-reduce:transition-none"
        >
          {isSubmitting ? (
            <>
              <Spinner data-icon="inline-start" />
              <span>Verifying...</span>
            </>
          ) : (
            <>
          Verify Code
            </>
          )}
        </Button>
      </form>

      <div className="mt-6 text-center">
        <Button
  type="button"
  onClick={onBack}
  className="inline-flex cursor-pointer items-center gap-2 "
>
  <ArrowLeft aria-hidden="true" className="size-4" />
  Change email address
</Button>
      </div>
    </div>
  );
}
