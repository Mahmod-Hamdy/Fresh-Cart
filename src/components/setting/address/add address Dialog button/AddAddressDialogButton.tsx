"use client"
import { X } from 'lucide-react'
import React, { useState } from 'react'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form'
import { addressSchema, AddressValue } from '@/lib/Schemas/Address Schema/addressSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { addAddress } from '@/actions/profile and address/address/addAddress.action'
import { toast } from 'sonner'
import { FieldError } from "@/components/ui/field"

const labelClass = "text-sm font-medium text-gray-700"
const fieldClass =
  "h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 placeholder:text-gray-400 transition-colors focus-visible:border-green-500 focus-visible:ring-2 focus-visible:ring-green-500/20 md:text-sm"

export default function AddAddressDialogButton({trigger,onAdded}:{trigger:React.ReactElement,onAdded:()=>Promise<void>}) {
  const [open, setOpen] = useState(false)
  const {register,handleSubmit,formState:{isSubmitting,errors}}=useForm<AddressValue>({
    resolver:zodResolver(addressSchema),
    mode:"all",
    defaultValues: {
      name:"",
      details:"",
      phone:"",
      city:""
    },
  })
  async function sendAddress(values:AddressValue){
    try {
      const response = await addAddress(values)
      console.log(response)
      toast.success("Your new address is added successfully")
      setOpen(false)
      await onAdded() 
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <>
    <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger render={trigger}/>
        <DialogContent
          showCloseButton={false}
          className="gap-0 rounded-3xl bg-white p-8 text-gray-900 shadow-2xl ring-0 sm:max-w-lg"
        >
          <form noValidate onSubmit={handleSubmit(sendAddress)} className="flex flex-col">
            <DialogHeader className="mb-6 flex-row items-center justify-between gap-4">
              <DialogTitle className="text-xl font-bold leading-tight text-gray-900">
                Add New Address
              </DialogTitle>
              <DialogClose
                aria-label="Close"
                className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-gray-200 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
              >
                <X aria-hidden="true" className="size-5" />
              </DialogClose>
            </DialogHeader>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="address" className={labelClass}>Address Name</Label>
                <Input {...register("name")} id="address" placeholder="e.g. Home, Office" className={fieldClass} />
                <FieldError>{errors.name?.message}</FieldError>
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="fullAddress" className={labelClass}>Full Address</Label>
                <textarea
                  id="fullAddress"
                  rows={3}
                  {...register("details")}
                  placeholder="Street, building, apartment..."
                  className="min-h-24 w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus-visible:border-green-500 focus-visible:ring-2 focus-visible:ring-green-500/20"
                />
                <FieldError>{errors.details?.message}</FieldError>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="phoneNumber" className={labelClass}>Phone Number</Label>
                  <Input {...register("phone")} id="phoneNumber" type="tel" placeholder="01xxxxxxxxx" className={fieldClass} />
                  <FieldError>{errors.phone?.message}</FieldError>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="city" className={labelClass}>City</Label>
                  <Input {...register("city")} id="city" placeholder="Cairo" className={fieldClass} />
                  <FieldError>{errors.city?.message}</FieldError>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <DialogClose
                type="button"
                className="h-12 rounded-xl bg-gray-100 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300"
              >
                Cancel
              </DialogClose>
              <Button
              disabled={isSubmitting}
                type="submit"
                className="h-12 hover:text-white rounded-xl bg-green-600 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2"
              >
                Add Address
              </Button>
            </div>
          </form>
        </DialogContent>
        </Dialog>
        </>
  )
}
