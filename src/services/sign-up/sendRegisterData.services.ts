import { RegisterValues } from "@/lib/Schemas/Register Schema/registerSchema"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function registerData(formData:RegisterValues){
    const response = await fetch(`${baseUrl}/api/v1/auth/signup`,
        {
        method: "POST",
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify(formData)
    }
    )
    const data = await response.json()
    return data;
}