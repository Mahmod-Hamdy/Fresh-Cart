"use server"
import { getMyToken } from "@/lib/authToken"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export async function getAllAddressesForUser(){
    const token = await getMyToken()
    const response = await fetch(`${baseUrl}/api/v1/addresses`,{
        headers:{
            token:token,
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    return data
}