"use server"
import { getMyToken } from "@/lib/authToken"
import { CheckoutSchemaType } from "@/lib/Schemas/Checkout Schema/checkout.schema"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function onlinePaymentMethod(cartId:string,shippingAddress:CheckoutSchemaType){
    const myToken = await getMyToken()
    // const response = await fetch(`${baseUrl}/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,{
    const response = await fetch(`${baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${process.env.NEXTAUTH_URL}`,{
        method: "POST",
        body:JSON.stringify({shippingAddress}),
        headers:{
            token : myToken,
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    return data
}