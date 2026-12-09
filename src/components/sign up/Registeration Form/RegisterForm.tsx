"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import {
  registerSchema,
  RegisterValues,
} from "@/lib/Schemas/Register Schema/registerSchema";
import { registerData } from "@/services/sign-up/sendRegisterData.services";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { signIn } from "next-auth/react";

const strengthLevels = [
  { label: "Weak", color: "bg-red-500", text: "text-red-500", width: "w-1/4" },
  {
    label: "Fair",
    color: "bg-orange-500",
    text: "text-orange-500",
    width: "w-2/4",
  },
  {
    label: "Good",
    color: "bg-yellow-500",
    text: "text-yellow-600",
    width: "w-3/4",
  },
  {
    label: "Strong",
    color: "bg-green-600",
    text: "text-green-600",
    width: "w-full",
  },
];

function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return strengthLevels[Math.max(score, 1) - 1];
}

const inputClass =
  "h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/30 aria-invalid:border-red-500";

const socialButtonClass =
  "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.4c-.24 1.4-1.66 4.1-5.4 4.1-3.25 0-5.9-2.7-5.9-6s2.65-6 5.9-6c1.85 0 3.1.79 3.8 1.47l2.6-2.5C16.74 3.6 14.6 2.6 12 2.6 6.8 2.6 2.6 6.8 2.6 12s4.2 9.4 9.4 9.4c5.43 0 9.03-3.82 9.03-9.2 0-.62-.07-1.09-.15-1.56H12Z"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
      <path
        fill="#1877F2"
        d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.68.24 2.68.24v2.95h-1.51c-1.49 0-1.95.93-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12Z"
      />
    </svg>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-red-600">
      {message}
    </p>
  );
}

function Label({
  htmlFor,
  children,
}: {
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 block text-sm font-medium text-gray-700"
    >
      {children}
      <span aria-hidden="true" className="text-red-500">
        {" "}
        *
      </span>
    </label>
  );
}

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const routerToLogin = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    mode: "all",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
  });

  const password = useWatch({ control, name: "password" });
  const strength = getPasswordStrength(password ?? "");

  // No auth backend exists yet; wire the API call here once it does.
  async function onSubmit(values: RegisterValues) {
    // setSubmitted(true)
    try {
      const response = await registerData(values);
      console.log(response);
      if (response.message === "success") {
        toast.success("Your Account is created Successfully");
        routerToLogin.push("/login")
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const describedBy = (id: string, hasError: boolean, extra?: string) =>
    [extra, hasError ? id : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Button type="button" className={socialButtonClass} onClick={() => signIn("google", { callbackUrl: "/" })}>
          <GoogleIcon />
          Google
        </Button>
        <Button type="button" className={socialButtonClass} onClick={() => signIn("facebook", { callbackUrl: "/" })}>
          <FacebookIcon />
          Facebook
        </Button>
      </div>

      <div
        className="my-6 flex items-center gap-4"
        role="separator"
        aria-label="or"
      >
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-sm text-gray-500">or</span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Name */}
        <div>
          <Label htmlFor="name">Full Name</Label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Enter Your Full Name"
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name-error", !!errors.name)}
            className={inputClass}
            {...register("name")}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email">Email</Label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="email@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email-error", !!errors.email)}
            className={inputClass}
            {...register("email")}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>

        {/* Password */}
        <div>
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="create a strong password"
              aria-invalid={!!errors.password}
              aria-describedby={describedBy(
                "password-error",
                !!errors.password,
                "password-strength password-hint",
              )}
              className={`${inputClass} pr-12`}
              {...register("password")}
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

          <div className="mt-2 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
              <div
                className={`h-full rounded-full transition-all motion-reduce:transition-none ${
                  password ? `${strength.color} ${strength.width}` : "w-0"
                }`}
              />
            </div>
            <span
              id="password-strength"
              aria-live="polite"
              className={`w-12 text-right text-xs font-medium ${
                password ? strength.text : "text-gray-400"
              }`}
            >
              {password ? strength.label : "Weak"}
            </span>
          </div>
          <p id="password-hint" className="mt-1.5 text-xs text-gray-500">
            Must be at least 8 characters with numbers and symbols
          </p>
          <FieldError id="password-error" message={errors.password?.message} />
        </div>

        {/* Confirm password */}
        <div>
          <Label htmlFor="rePassword">Confirm Password</Label>
          <div className="relative">
            <input
              id="rePassword"
              type={showRePassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="confirm your password"
              aria-invalid={!!errors.rePassword}
              aria-describedby={describedBy(
                "rePassword-error",
                !!errors.rePassword,
              )}
              className={`${inputClass} pr-12`}
              {...register("rePassword")}
            />
            <Button
              type="button"
              onClick={() => setShowRePassword((v) => !v)}
              aria-label={showRePassword ? "Hide password" : "Show password"}
              aria-pressed={showRePassword}
              className="absolute top-1/2 cursor-pointer -translate-y-1/2 right-1 flex w-12 items-center justify-center text-gray-400 hover:text-gray-600 focus-visible:text-green-600 focus-visible:outline-none hover:bg-transparent"
            >
              {showRePassword ? (
                <EyeOff aria-hidden="true" className="size-5" />
              ) : (
                <Eye aria-hidden="true" className="size-5" />
              )}
            </Button>
          </div>
          <FieldError
            id="rePassword-error"
            message={errors.rePassword?.message}
          />
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+1 234 567 8900"
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone-error", !!errors.phone)}
            className={inputClass}
            {...register("phone")}
          />
          <FieldError id="phone-error" message={errors.phone?.message} />
        </div>

        {/* Terms */}
        <div>
          <div className="flex items-start gap-3">
            <input
              id="terms"
              type="checkbox"
              aria-invalid={!!errors.terms}
              aria-describedby={describedBy("terms-error", !!errors.terms)}
              className="mt-0.5 size-4 shrink-0 cursor-pointer rounded border-gray-300 accent-green-600"
              {...register("terms")}
            />
            <label htmlFor="terms" className="text-sm text-gray-700">
              I agree to the{" "}
              <Link
                href="/terms"
                className="font-medium text-green-600 hover:underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-medium text-green-600 hover:underline"
              >
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-red-500">
                {" "}
                *
              </span>
            </label>
          </div>
          <FieldError id="terms-error" message={errors.terms?.message} />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-6 text-base font-semibold text-white shadow-sm transition-colors hover:bg-green-700 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 disabled:opacity-60 motion-reduce:transition-none"
        >
          {isSubmitting ? (
            <>
              <Spinner data-icon="inline-start" />
              <span>Please wait</span>
            </>
          ) : (
            <>
              <UserPlus aria-hidden="true" className="size-5" />
              <span>Create My Account</span>
            </>
          )}
        </Button>
      </form>

      <div className="mt-8 border-t border-gray-100 pt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-green-600 hover:underline"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
