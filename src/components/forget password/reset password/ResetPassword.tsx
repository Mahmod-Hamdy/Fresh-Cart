"use client";

import { useState } from "react";
import { Check, Eye, EyeOff, Lock, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { resetPasswordSchema, ResetPasswordValues } from "@/lib/Schemas/forget password/resetPasswordSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { putResetPassword } from "@/services/forget password/putResetPassword.services";

type StepStatus = "done" | "active" | "pending";

const steps: { label: string; icon: LucideIcon; status: StepStatus }[] = [
  { label: "Email", icon: Check, status: "done" },
  { label: "Verification", icon: Check, status: "done" },
  { label: "Password", icon: Lock, status: "active" },
];

const stepCircleClass: Record<StepStatus, string> = {
  done: "bg-green-600 text-white shadow-md ring-4 ring-green-100",
  active: "bg-green-600 text-white shadow-md ring-4 ring-green-100",
  pending: "bg-gray-100 text-gray-400",
};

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


export default function ResetPassword({email,onSuccess}:{email:string,onSuccess:()=>void}) {
const [showPassword, setShowPassword] = useState(false);



    const{register,handleSubmit,formState:{errors,isSubmitting}} =useForm<ResetPasswordValues>({
          resolver:zodResolver(resetPasswordSchema),
          mode:"all",
          defaultValues:{
            newPassword: "",
            rePassword:""
          },
      })
      async function ResetPassword(values:ResetPasswordValues){
        try {
          const response = await putResetPassword({email:email,newPassword:values.newPassword})
          console.log(response, "response of reset password");
          if (response.token) {
      toast.success("Your password has been reset successfully");
        onSuccess()
    }else{
        toast.error(response.message);
      }
        } catch (error) {
          console.log(error)
        }
      }
  return (
    <>
    <div className="mx-auto w-full max-w-xl rounded-2xl bg-white px-5 py-8 shadow-lg ring-1 ring-gray-100 sm:px-8 sm:py-10">
      {/* Header */}
      <div className="text-center">
        <p className="text-3xl font-bold tracking-tight text-green-600">
          Fresh<span className="text-gray-900">Cart</span>
        </p>
        <h2 id="reset-title" className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
          Create New Password
        </h2>
        <p className="mt-2 text-gray-600">
          Your new password must be different from previous passwords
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
      <form noValidate onSubmit={handleSubmit(ResetPassword)} className="mt-8 space-y-6">
        <div>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-gray-700">
            New Password
          </label>
<div className="relative">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gray-400"
            />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter new password"
              aria-invalid={!!errors.newPassword}
              aria-describedby={errors.newPassword ? "newPassword-error" : undefined}
              className={`${inputClass} pr-12`}
              {...register("newPassword")}
            />
            <Button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute top-1/2 cursor-pointer -translate-y-1/2 right-1 flex w-12 items-center justify-center text-gray-400 hover:text-gray-600 focus-visible:text-green-600 focus-visible:outline-none hover:bg-transparent"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" className="size-5" />
              ) : (
                <Eye aria-hidden="true" className="size-5" />
              )}
            </Button>
          </div>
          <FieldError id="newPassword-error" message={errors.newPassword?.message} />
        </div>
        <div>
          <label htmlFor="login-repassword" className="mb-1.5 block text-sm font-medium text-gray-700">
            Confirm Password
          </label>
<div className="relative">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gray-400"
            />
            <input
              id="login-repassword"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Confirm new password"
              aria-invalid={!!errors.rePassword}
              aria-describedby={errors.rePassword ? "rePassword-error" : undefined}
              className={`${inputClass} pr-12`}
              {...register("rePassword")}
            />
            <Button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute top-1/2 cursor-pointer -translate-y-1/2 right-1 flex w-12 items-center justify-center text-gray-400 hover:text-gray-600 focus-visible:text-green-600 focus-visible:outline-none hover:bg-transparent"
            >
              {showPassword ? (
                <EyeOff aria-hidden="true" className="size-5" />
              ) : (
                <Eye aria-hidden="true" className="size-5" />
              )}
            </Button>
          </div>
          <FieldError id="rePassword-error" message={errors.rePassword?.message} />
        </div>
        <Button
          type="submit"
          className="inline-flex h-12 w-full items-center justify-center hover:text-white gap-2 rounded-xl bg-green-600 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 motion-reduce:transition-none"
        >
          {isSubmitting ? (
            <>
              <Spinner data-icon="inline-start" />
              <span>Please wait</span>
            </>
          ) : (
            <>
          Reset Password
            </>
          )}
        </Button>
      </form>
    </div>
    </>
  );
}
