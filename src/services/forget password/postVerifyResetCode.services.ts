import { ResetCodeValue } from "@/lib/Schemas/forget password/resetCodeSchema";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function postVerifyResetCode(formData:ResetCodeValue){
    const response = await fetch(`${baseUrl}/api/v1/auth/verifyResetCode`,{
        method:"POST",
        body:JSON.stringify(formData),
        headers:{"Content-Type": "application/json"}
    })
    const data = await response.json()
    return data
}