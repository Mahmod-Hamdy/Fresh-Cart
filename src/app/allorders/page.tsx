"use client"
import HeaderOfAllOrders from '@/components/all orders/header of all orders/HeaderOfAllOrders'
import MyAllOrders from '@/components/all orders/my all orders/MyAllOrders'
import NoOrdersYet from '@/components/all orders/no orders yet/NoOrdersYet'
import { getUserOrders } from '@/services/myAllOrders/getUserOrders.services'
import { AllOrdersInterface} from '@/types/all orders/allOrders.types'
import React, { useEffect, useState } from 'react'
import Loading from '../loading'

export default function Page() {
  const [myOrders, setMyOrders] = useState<AllOrdersInterface[]>([])
  const [loading,setIsloading] = useState(true)
  useEffect(()=>{
  async function getAllUserOrders(){
    try {
      setIsloading(true)
      const response = await getUserOrders()
      console.log(response,"user order")
      setMyOrders(response)
    } catch (error) {
      console.log(error)
    } finally {
    setIsloading(false)
}
  }
    getAllUserOrders()
  },[])

  if(loading===true){
    return(<>
    <Loading/>
    </>)
  }
  if(myOrders.length ===0 ){
    return(<>
    <NoOrdersYet/>
    </>)
  }
  return (
    <>
      <div className="container mx-auto px-4 py-8">
      <HeaderOfAllOrders myOrders={myOrders}/>
      {myOrders.toReversed().map((myOnlyOrder)=><MyAllOrders key={myOnlyOrder.id} myOnlyOrder={myOnlyOrder}/>)}
      </div>
    </>
  )
}
