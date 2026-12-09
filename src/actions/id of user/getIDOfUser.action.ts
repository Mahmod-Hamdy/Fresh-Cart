"use server"
import { getMyToken } from "@/lib/authToken"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export async function getIdOfUser(){
    const token= await getMyToken()
    const response = await fetch(`${baseUrl}/api/v1/auth/verifyToken`,{
        method:"GET",
        headers:{
            token:token,
            "Content-Type": "application/json"
        }
    })
    const data= await response.json()
    if(!response.ok || !data.decoded){
        throw new Error(data.message || "Failed to verify token")
    }
    console.log("userId",data.decoded.id)
    return data.decoded.id
}