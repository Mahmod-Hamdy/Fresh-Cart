"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Eye, EyeOff, Lock, Mail, ShieldCheck, Star, UserPlus, Users } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { loginSchema, LoginValues } from "@/lib/Schemas/Login Schema/loginSchema";
import { useRouter } from "next/navigation";
import {signIn} from "next-auth/react"
import { Button } from "@/components/ui/button";


const inputClass =
  "h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus:border-green-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600/30 aria-invalid:border-red-500";

const socialButtonClass =
  "inline-flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600";

const trustItems = [
  { label: "SSL Secured", icon: ShieldCheck },
  { label: "50K+ Users", icon: Users },
  { label: "4.9 Rating", icon: Star },
];

// 
const oauthErrorMessages: Record<string, string> = {
  NoEmail: "Your account didn't share an email address. Please use email sign in.",
  OAuthSignin: "Couldn't start social sign in. Please try again.",
  OAuthCallback: "Social sign in was cancelled or failed. Please try again.",
  AccessDenied: "Access denied.",
};
// 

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

// export default function LoginForm() {
  export default function LoginForm({ oauthError }: { oauthError?: string }) {
  const [showPassword, setShowPassword] = useState(false);
const routeToHomePage = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: "onTouched",
    defaultValues: { email: "", password: "", keepSignedIn: false },
  });

  // No sign-in service exists yet; call it here once it does.
  async function logInData(values: LoginValues) {
const response = await signIn("credentials",{
  email:values?.email,
  password:values?.password,
  redirect:false
});
if(response?.ok){
  toast.success("Welcome To Our Store")
routeToHomePage.push("/")
}else{
  toast.error(response?.error)
}
  }
  return (
    <div className="mt-8">

      {/*  */}
      {oauthError && (
  <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
    {oauthErrorMessages[oauthError] ?? oauthError}
  </p>
)}
      {/*  */}
      <div className="space-y-3">
        <Button type="button" className={socialButtonClass} onClick={() => signIn("google", { callbackUrl: "/" })}>
          <GoogleIcon />
          Continue with Google
        </Button>
        <Button type="button" className={socialButtonClass} onClick={() => signIn("facebook", { callbackUrl: "/" })}>
          <FacebookIcon />
          Continue with Facebook
        </Button>
      </div>

      <div className="my-6 flex items-center gap-4" role="separator" aria-label="Or continue with email">
        <span className="h-px flex-1 bg-gray-200" />
        <span className="text-xs font-medium tracking-wide text-gray-500 uppercase">
          Or continue with email
        </span>
        <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form noValidate onSubmit={handleSubmit(logInData)} className="space-y-5">
        {/* Email */}
        <div>
          <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gray-400"
            />
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              className={inputClass}
              {...register("email")}
            />
          </div>
          <FieldError id="login-email-error" message={errors.email?.message} />
        </div>

        {/* Password */}
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-4">
            <label htmlFor="login-password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <Link
              href="/forgetpassword"
              className="text-sm font-medium text-green-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <Lock
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-gray-400"
            />
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "login-password-error" : undefined}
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
          <FieldError id="login-password-error" message={errors.password?.message} />
        </div>

        {/* Keep me signed in */}
        <div className="flex items-center gap-3">
          <input
            id="keepSignedIn"
            type="checkbox"
            className="size-4 shrink-0 cursor-pointer rounded border-gray-300 accent-green-600"
            {...register("keepSignedIn")}
          />
          <label htmlFor="keepSignedIn" className="cursor-pointer text-sm text-gray-700">
            Keep me signed in
          </label>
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
              <span>Sign In</span>
            </>
          )}
        </Button>
      </form>

      <p className="mt-8 border-t border-gray-100 pt-6 text-center text-sm text-gray-600">
        New to FreshCart?{" "}
        <Link href="/signup" className="font-semibold text-green-600 hover:underline">
          Create an account
        </Link>
      </p>

      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-gray-500">
        {trustItems.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center gap-1.5">
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
