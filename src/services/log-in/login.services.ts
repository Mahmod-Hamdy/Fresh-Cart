import { LoginValues } from "@/lib/Schemas/Login Schema/loginSchema";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function logIn(formData:LoginValues){
    const response= await fetch(`${baseUrl}/api/v1/auth/signin`,{
        method:"POST",
        body:JSON.stringify(formData),
        headers:{"Content-Type": "application/json"}

    })
    const data = await response.json()
    return data;
}