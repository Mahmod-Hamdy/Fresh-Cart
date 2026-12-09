"use server"
import { getMyToken } from "@/lib/authToken"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export async function updateProductCartForUser(productId:string,count:number){
    const token = await getMyToken()
    const response = await fetch(`${baseUrl}/api/v2/cart/${productId}`,{
        "method":"PUT",
        body:JSON.stringify({count}),
        "headers":{
            token:token,
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    return data
}