"use server"
import { getMyToken } from "@/lib/authToken"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function getUserCart(){
    let token: string
    try {
        token = await getMyToken()
    } catch {
        // User is not logged in: return an empty result instead of throwing
        return { status: "fail", message: "Please login first", numOfCartItems: 0, data: { products: [] } }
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
