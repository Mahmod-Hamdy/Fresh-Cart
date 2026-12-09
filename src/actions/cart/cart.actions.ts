"use server"
import { getMyToken } from "@/lib/authToken"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function addProductToCart(productId:string){
    const myToken = await getMyToken()
    const response = await fetch(`${baseUrl}/api/v2/cart`,{
        method:"POST",
        body:JSON.stringify({productId}),
        headers:{
            token : myToken,
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    return data
}