"use server"
import { getMyToken } from "@/lib/authToken"
import { CheckoutSchemaType } from "@/lib/Schemas/Checkout Schema/checkout.schema"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function cashOnDeliveryPaymentMethod(cartId:string,shippingAddress:CheckoutSchemaType){
    const myToken = await getMyToken()
    const response = await fetch(`${baseUrl}/api/v2/orders/${cartId}`,{
        method:"POST",
        body:JSON.stringify({shippingAddress}),
        headers:{
            token : myToken,
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    return data
}