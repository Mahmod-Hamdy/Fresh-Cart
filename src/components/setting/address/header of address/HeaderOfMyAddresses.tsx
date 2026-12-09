import { Plus} from 'lucide-react'
import React from 'react'

import { Button } from '@/components/ui/button';
import AddAddressDialogButton from '../add address Dialog button/AddAddressDialogButton'

export default function HeaderOfMyAddresses({onAdded}:{onAdded:()=>Promise<void>}) {
  return (
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between w-full min-w-0">
        <div className="min-w-0">
          <h2
            id="my-addresses-heading"
            className="text-xl font-bold text-gray-900 sm:text-2xl"
          >
            My Addresses
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Manage your saved delivery addresses
          </p>
        </div>
<AddAddressDialogButton onAdded={onAdded} trigger={<Button className="h-12 rounded-xl bg-green-600 text-sm font-semibold text-white shadow-lg shadow-green-600/25 transition-colors hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 hover:text-white">
        <Plus aria-hidden="true" className="size-4.5" />
          Add Address
          </Button>}/>
      </div>
  )
}
