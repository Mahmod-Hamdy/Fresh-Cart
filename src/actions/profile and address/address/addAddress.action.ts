"use server"
import { getMyToken } from "@/lib/authToken"
import { AddressValue } from "@/lib/Schemas/Address Schema/addressSchema"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export async function addAddress(formData:AddressValue){
    const token = await getMyToken()
    const response = await fetch(`${baseUrl}/api/v1/addresses`,{
        method:"POST",
        headers:{
            token:token,
            "Content-Type": "application/json"
        },
        body:JSON.stringify(formData)
    }
)
    const data = await response.json()
    return data
}