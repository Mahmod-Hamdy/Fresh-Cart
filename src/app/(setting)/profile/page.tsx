import ChangePassword from '@/components/setting/profile/change password/ChangePassword'
import HeaderOfProfile from '@/components/setting/profile/header of profile/HeaderOfProfile'
import ProfileInformation from '@/components/setting/profile/Profile Information/ProfileInformation'
import { Suspense } from 'react'

export default function page() {
  return (
    <>
      <HeaderOfProfile/>
      <Suspense
        fallback={
          <div className="h-96 w-full animate-pulse rounded-2xl border border-gray-100 bg-white shadow-sm" />
        }
      >
        <ProfileInformation/>
      </Suspense>
      <ChangePassword/>
    </>
  )
}
