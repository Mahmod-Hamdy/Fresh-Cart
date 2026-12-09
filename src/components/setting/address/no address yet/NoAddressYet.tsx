import { MapPin, Plus } from 'lucide-react'
import React from 'react'
import { Button } from '@/components/ui/button'
import AddAddressDialogButton from '../add address Dialog button/AddAddressDialogButton'

export const addFirstAddressButtonClass =
  "h-12 w-full rounded-xl bg-green-600 px-6 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-colors hover:bg-green-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 sm:w-auto"

export default function NoAddressYet({onAdded}:{onAdded:()=>Promise<void>}) {
  return (
    <section
      aria-labelledby="no-addresses-heading"
      className="flex w-full min-w-0 flex-col items-center rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm sm:px-10 sm:py-16 lg:py-20"
    >
      <span className="flex size-16 items-center justify-center rounded-full bg-gray-100 text-gray-400 sm:size-20">
        <MapPin aria-hidden="true" className="size-8 sm:size-10" />
      </span>

      <h3
        id="no-addresses-heading"
        className="mt-5 text-lg font-bold text-gray-900 sm:mt-6 sm:text-xl"
      >
        No Addresses Yet
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-500 sm:text-base">
        Add your first delivery address to make checkout{' '}
        <br className="hidden sm:inline" />
        faster and easier.
      </p>

      <div className="mt-6 w-full sm:mt-8 sm:w-auto">
        <AddAddressDialogButton onAdded={onAdded} trigger={<Button type="button" className={addFirstAddressButtonClass}>
          <Plus aria-hidden="true" className="size-4.5" />
          Add Your First Address
        </Button>}/>
      </div>
    </section>
  )
}
