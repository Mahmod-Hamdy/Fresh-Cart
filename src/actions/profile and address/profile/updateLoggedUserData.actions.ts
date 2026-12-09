"use server"
import { getMyToken } from "@/lib/authToken"
import { profileInformationValues } from "@/lib/Schemas/Profile Information Schema/profileInformationSchema"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export async function updateLoggedUserData(formData:profileInformationValues){
    const token = await getMyToken()
    const response = await fetch(`${baseUrl}/api/v1/users/updateMe/`,{
        method:"PUT",
        headers:{
            token:token,
            "Content-Type": "application/json"
        },
        body:JSON.stringify(formData)
    })
    const data = await response.json()
    return data;
}