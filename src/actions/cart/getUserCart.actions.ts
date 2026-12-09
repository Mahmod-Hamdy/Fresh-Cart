"use server"
import { getMyToken } from "@/lib/authToken"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function getUserCart(){
    const token = await getMyToken()
    if (!token) {
    return { status: "fail", message: "Please login first" }
}
    const response = await fetch (`${baseUrl}/api/v2/cart`,
        {
            headers:{
                token:token,
                "Content-Type": "application/json"
            }
        }
    )
    const data = await response.json()
    return data;
}