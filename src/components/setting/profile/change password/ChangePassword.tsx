"use client"

import { useState } from 'react'
import { Eye, EyeOff, Lock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useForm } from 'react-hook-form';
import { changePasswordSchema, ChangePasswordValue } from '@/lib/Schemas/update logged user password schema/changeUserPasswordSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { changeLoggedUserPassword } from '@/actions/profile and address/profile/updateLoggedUserPassword.actions';
import { toast } from 'sonner';
import { signOut } from 'next-auth/react';
import { Spinner } from '@/components/ui/spinner';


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

export default function ChangePassword() {
  const [showPassword, setShowPassword] = useState(false);
  const{register,handleSubmit,formState:{errors,isSubmitting}}=useForm<ChangePasswordValue>({
    resolver:zodResolver(changePasswordSchema),
    mode:"all",
    defaultValues:{
      currentPassword:"",
    password:"",
    rePassword:""
    }
  })
  async function changeUserPassword(values:ChangePasswordValue){
    try {
      const response = await changeLoggedUserPassword(values)
      if(response.success){
        toast.success(response.message)
        signOut({ callbackUrl: "/login" })
      }else {
    toast.error("Fail , Your current password isn't correct")
}
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <section
      aria-labelledby="change-password-heading"
      className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm mt-7"
    >
      <div className="p-5 sm:p-8">
        <div className="mb-6 flex items-center gap-4 sm:mb-8">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-orange-500 sm:size-14">
            <Lock aria-hidden="true" className="size-6" />
          </span>
          <div className="min-w-0">
            <h2
              id="change-password-heading"
              className="text-lg font-bold text-gray-900 sm:text-xl"
            >
              Change Password
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Update your account password
            </p>
          </div>
        </div>

        {/* Presentation-only: not connected to a change-password API */}
        <form className="flex flex-col" onSubmit={handleSubmit(changeUserPassword)}>
<div className='mb-4'>
          <label htmlFor="login-password" className="mb-1.5 block text-sm font-medium text-gray-700">
            Current Password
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
              aria-invalid={!!errors.currentPassword}
              aria-describedby={errors.currentPassword ? "currentPassword-error" : undefined}
              className={`${inputClass} pr-12`}
              {...register("currentPassword")}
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
          <FieldError id="currentPassword-error" message={errors.currentPassword?.message} />
        </div>
<div className='mb-4'>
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
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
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
          <FieldError id="password-error" message={errors.password?.message} />
        </div>
        <div>
          <label htmlFor="login-repassword" className="mb-1.5 block text-sm font-medium text-gray-700">
            Confirm New Password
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
          <div className="mt-6 sm:mt-8">
            <Button
              type="submit"
              className="h-12 w-full rounded-xl bg-orange-500 px-6 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition-colors hover:bg-orange-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              {isSubmitting ? (
            <>
              <Spinner data-icon="inline-start" />
              <span>Please wait</span>
            </>
          ) : (
            <>
          <Lock aria-hidden="true" className="size-4.5" />
              Change Password
            </>
          )}
            </Button>
          </div>
        </form>
      </div>
    </section>
  )
}
