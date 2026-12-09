"use client"
import { removeAddress } from '@/actions/profile and address/address/removeAddress.action'
import { Button } from '@/components/ui/button'
import { DataOfAddressInterface } from '@/types/address/address.type'
import { Building2, MapPin, Phone, Trash2 } from 'lucide-react'
import React from 'react'

export default function AddressInformation({address,setMyAddresses}:{address:DataOfAddressInterface,setMyAddresses:(myAddresses:DataOfAddressInterface[])=>void}) {
  async function removeThisAddress(id:string){
    const response = await removeAddress(id)
    setMyAddresses(response.data)
  }
  return (
          <li
            className="h-full min-w-0 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <MapPin aria-hidden="true" className="size-5.5" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="wrap-break-word text-base font-bold text-gray-900">
                      {address.name}
                    </h3>
                    <p className="mt-1 wrap-break-word text-sm text-gray-500">
                      {address.details}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      type="button"
                      onClick={()=>{removeThisAddress(address._id)}}
                      aria-label={`Delete ${address.name}`}
                      className="flex size-9 items-center justify-center rounded-lg bg-gray-100 text-gray-600 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </Button>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
                  <span className="flex min-w-0 items-center gap-1.5">
                    <Phone aria-hidden="true" className="size-4 shrink-0 text-gray-400" />
                    <span className="break-all">{address.phone}</span>
                  </span>
                  <span className="flex min-w-0 items-center gap-1.5">
                    <Building2 aria-hidden="true" className="size-4 shrink-0 text-gray-400" />
                    <span className="wrap-break-word">{address.city}</span>
                  </span>
                </div>
              </div>
            </div>
          </li>
  )
}
