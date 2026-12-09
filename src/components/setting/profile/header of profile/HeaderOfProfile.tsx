import React from 'react'

export default function HeaderOfProfile() {
  return (
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between w-full min-w-0">
        <div className="min-w-0">
          <h2
            id="my-addresses-heading"
            className="text-xl font-bold text-gray-900 sm:text-2xl"
          >
            Account Settings
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Update your profile information and change your password
          </p>
        </div>
      </div>
  )
}
