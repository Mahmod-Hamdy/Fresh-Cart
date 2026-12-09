"use client"
import React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Save } from 'lucide-react'
import { SessionUser } from './ProfileInformation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { profileInformationSchema, profileInformationValues } from '@/lib/Schemas/Profile Information Schema/profileInformationSchema'
import { updateLoggedUserData } from '@/actions/profile and address/profile/updateLoggedUserData.actions'
import { FieldError } from "@/components/ui/field"
import { toast } from 'sonner'


const labelClass = "text-sm font-medium text-gray-700"
const fieldClass =
    "h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus-visible:border-green-500 focus-visible:ring-2 focus-visible:ring-green-500/20 md:text-sm"

export default function ProfileInformationForm({userInformation}:{userInformation?:SessionUser}) {
const{register,handleSubmit,formState:{isSubmitting,errors}} = useForm<profileInformationValues>({
    resolver:zodResolver(profileInformationSchema),
    mode:"all",
    defaultValues:{
        name:userInformation?.name ?? "",
        email:userInformation?.email ??  "",
        phone:""
    },
})
async function updateMyInformationData(values:profileInformationValues){
    try {
        const response = await updateLoggedUserData(values)
        console.log(response)
        toast.success("Profile information is updated")
    } catch (error) {
        console.log(error)
    }
}
    return (
        <>
        {/* Presentation-only: no update-profile API exists in the project yet */}
            <form onSubmit={handleSubmit(updateMyInformationData)} className="flex flex-col">
            <FieldGroup className="gap-5">
                <Field>
                <FieldLabel htmlFor="profile-name" className={labelClass}>
                    Full Name
                </FieldLabel>
                <Input
                {...register("name")}
                    id="profile-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Enter your name"
                    className={fieldClass}
                />
                <FieldError>{errors.name?.message}</FieldError>
                </Field>

                <Field>
                <FieldLabel htmlFor="profile-email" className={labelClass}>
                    Email Address
                </FieldLabel>
                <Input
                {...register("email")}
                    id="profile-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email"
                    className={fieldClass}
                />
                <FieldError>{errors.email?.message}</FieldError>
                </Field>

                <Field>
                <FieldLabel htmlFor="profile-phone" className={labelClass}>
                    Phone Number
                </FieldLabel>
                <Input
                {...register("phone")}
                    id="profile-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="01xxxxxxxxx"
                    className={fieldClass}
                />
                <FieldError>{errors.phone?.message}</FieldError>
                </Field>
            </FieldGroup>

            <div className="mt-6 sm:mt-8">
                <Button
                disabled={isSubmitting}
                type="submit"
                className="h-12 w-full rounded-xl bg-green-600 px-6 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-colors hover:bg-green-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 sm:w-auto"
                >
                <Save aria-hidden="true" className="size-4.5" />
                Save Changes
                </Button>
            </div>
            </form>
        </>
    )
}
