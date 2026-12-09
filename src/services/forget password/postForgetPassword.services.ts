import { EmailValue } from "@/lib/Schemas/forget password/emailSchema";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function postForgetPassword(formData:EmailValue){
    const response = await fetch(`${baseUrl}/api/v1/auth/forgotPasswords`,{
        method:"POST",
        body:JSON.stringify(formData),
        headers:{"Content-Type": "application/json"}
    })
    const data = await response.json()
    return data
}