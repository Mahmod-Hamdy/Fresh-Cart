"use server"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
import { getMyToken } from "@/lib/authToken"
export async function clearUserCart(){
    const token=await getMyToken()
    const response = await fetch(`${baseUrl}/api/v2/cart`,{
        method:"DELETE",
        headers:{
            token:token,
            "Content-Type": "application/json"
        }
    })
    const data= await response.json()
    return data;
}