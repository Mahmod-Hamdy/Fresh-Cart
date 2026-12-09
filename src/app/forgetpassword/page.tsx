"use client"
import {
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useState,useLayoutEffect } from "react";
import Email from "@/components/forget password/email address/Email";
import VerificationCode from "@/components/forget password/verification code/VerificationCode";
import ResetPassword from "@/components/forget password/reset password/ResetPassword";
import PasswordSuccessfullyReset from "@/components/forget password/password successfully reset/PasswordSuccessfullyReset";

const trustIndicators: { label: string; icon: LucideIcon }[] = [
  { label: "Email Verification", icon: Mail },
  { label: "Secure Reset", icon: ShieldCheck },
  { label: "Encrypted", icon: Lock },
];

// Password-reset illustration built from lucide icons (no image assets)
function ResetIllustration() {
  return (
    <div
    role="img"
    aria-label="Padlock with an email envelope and a key"
    className="relative flex aspect-4/3 w-full items-center justify-center overflow-hidden bg-green-50"
    >
      {/* Soft background shapes */}
      <span aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-green-100" />
      <span aria-hidden="true" className="absolute -bottom-20 -left-20 size-64 rounded-full bg-green-100" />
      <div aria-hidden="true" className="relative">
        {/* Central lock */}
        <div className="flex size-28 items-center justify-center rounded-3xl bg-white shadow-lg ring-1 ring-green-100 sm:size-36">
          <div className="flex size-20 items-center justify-center rounded-2xl bg-green-100 sm:size-24">
            <Lock className="size-10 text-green-600 sm:size-12" strokeWidth={2.2} />
          </div>
        </div>

        {/* Floating envelope */}
        <div className="absolute -top-6 -left-14 flex size-14 -rotate-12 items-center justify-center rounded-2xl bg-white shadow-md sm:-left-20 sm:size-16">
          <Mail className="size-7 text-green-600 sm:size-8" />
        </div>

        {/* Floating key */}
        <div className="absolute -right-14 -bottom-6 flex size-14 rotate-12 items-center justify-center rounded-2xl bg-white shadow-md sm:-right-20 sm:size-16">
          <KeyRound className="size-7 text-green-600 sm:size-8" />
        </div>

        {/* Shield badge */}
        <div className="absolute -top-3 -right-3 flex size-10 items-center justify-center rounded-full bg-green-600 shadow-md ring-4 ring-green-50">
          <ShieldCheck className="size-5 text-white" />
        </div>
      </div>
    </div>
  );
}

export default function ForgetPasswordPage() {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState("");
    
     useLayoutEffect(() => {
    return () => {
      setStep(1);
      setEmail("");
    };
  }, []);
  return (
    <main className="w-full flex-1 overflow-x-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-16">
        {/* Informational panel */}
        <section aria-labelledby="reset-intro" className="text-center">
          <div className="mx-auto max-w-xl overflow-hidden rounded-2xl shadow-lg">
            <ResetIllustration />
          </div>

          <h1
            id="reset-intro"
            className="mx-auto mt-8 max-w-xl text-2xl font-bold text-gray-900 sm:text-3xl"
          >
            Reset Your Password
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base text-gray-600 sm:text-lg">
            Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back
            into your account in no time.
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {trustIndicators.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2 text-sm text-gray-600 rounded-xl p-2 bg-green-100">
                <Icon aria-hidden="true" className="size-4 text-green-600" />
                {label}
              </li>
            ))}
          </ul>
        </section>

        {/* Reset form card */}
        <section aria-labelledby="forgot-title" className="w-full">
            {step === 1 && <Email defaultEmail={email} onSuccess={(userEmail) => {setStep(2); setEmail(userEmail);}} />}
            {step === 2 && <VerificationCode email={email} onBack={() => setStep(1)} onSuccess={() => setStep(3)}/>}
            {step === 3 && <ResetPassword onSuccess={() => setStep(4)} email={email}/>}
            {step === 4 && <PasswordSuccessfullyReset/>}
        </section>
      </div>
    </main>
  );
}
