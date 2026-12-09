import { User } from 'lucide-react'
import React from 'react'
import { getServerSession } from 'next-auth'
import { authOptionsForLogin } from '@/lib/nextAuthOptionsForLogIn'
import { Badge } from '@/components/ui/badge'
import ProfileInformationForm from './ProfileInformationForm'


export type SessionUser = { name?: string | null; email?: string | null; role?: string }

export default async function ProfileInformation() {
  const session = await getServerSession(authOptionsForLogin)
  const user = session?.user as SessionUser | undefined 
  const role = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
    : 'User'
  return (
    <section
      aria-labelledby="profile-information-heading"
      className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
    >
      {/* Profile form */}
      <div className="p-5 sm:p-8">
        <div className="mb-6 flex items-center gap-4 sm:mb-8">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 sm:size-14">
            <User aria-hidden="true" className="size-6" />
          </span>
          <div className="min-w-0">
            <h2
              id="profile-information-heading"
              className="text-lg font-bold text-gray-900 sm:text-xl"
            >
              Profile Information
            </h2>
            <p className="mt-0.5 text-sm text-gray-500">
              Update your personal details
            </p>
          </div>
        </div>
        <ProfileInformationForm userInformation={user}/>
        
      </div>

      {/* Account information */}
      <div className="border-t border-gray-100 bg-gray-50/60 p-5 sm:p-8">
        <h3 className="text-base font-bold text-gray-900">Account Information</h3>
        <dl className="mt-4 flex flex-col gap-3 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-gray-500">User ID</dt>
            <dd className="font-medium text-gray-900">-</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-gray-500">Role</dt>
            <dd>
              <Badge className="h-6 rounded-full bg-green-50 px-3 text-xs font-semibold text-green-700">
                {role}
              </Badge>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
