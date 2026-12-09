"use server"
import { getMyToken } from "@/lib/authToken"
import { ChangePasswordValue } from "@/lib/Schemas/update logged user password schema/changeUserPasswordSchema"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function changeLoggedUserPassword(formData:ChangePasswordValue){
    const token = await getMyToken()
    const response = await fetch(`${baseUrl}/api/v1/users/changeMyPassword`,{
        method:"PUT",
        body:JSON.stringify(formData),
        headers:{
            token:token,
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    if(response.ok){
        return { success: true, message: "Password changed successfully" }
    }
    return data
}