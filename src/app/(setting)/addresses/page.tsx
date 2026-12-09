"use client"
import { getAllAddressesForUser } from '@/actions/profile and address/address/getAllAddressesForUser.action'
import Loading from '@/app/loading'
import AddressInformation from '@/components/setting/address/address information/AddressInformation'
import HeaderOfMyAddresses from '@/components/setting/address/header of address/HeaderOfMyAddresses'
import NoAddressYet from '@/components/setting/address/no address yet/NoAddressYet'
import { AddressInterface, DataOfAddressInterface } from '@/types/address/address.type'
import { useEffect, useState } from 'react'

export default function Page() {
  const [myAddresses, setMyAddresses] = useState<DataOfAddressInterface[]|[]>([])
  const [isLoading, setIsLoading] = useState(true)
  // useEffect(()=>{
    async function getMyAddress(){
      try {
        const response:AddressInterface = await getAllAddressesForUser()
        const dataOfAddress:DataOfAddressInterface[]=response.data
        console.log(dataOfAddress)
        setMyAddresses(dataOfAddress)
      } catch (error) {
        console.log(error)
      }finally{
        setIsLoading(false)
      }
    }
      useEffect(()=>{
         // eslint-disable-next-line
    getMyAddress()
  },[])
  if(isLoading===true){
    return(<><Loading/></>)
  }
if(myAddresses.length===0){
  return(<><NoAddressYet onAdded={getMyAddress}/></>)
}
  return (
    <>
      <HeaderOfMyAddresses onAdded={getMyAddress}/>
      <section aria-labelledby="my-addresses-heading" className="w-full min-w-0">
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5">
          {myAddresses.map((address)=><AddressInformation key={address._id} address={address} setMyAddresses={setMyAddresses}/>)}
        </ul>
      </section>
      {/* <AddressInformation /> */}
    </>
  )
}
