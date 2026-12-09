const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

type ResetPasswordBody ={
    email:string,
    newPassword:string
} 
export async function putResetPassword(formData:ResetPasswordBody){
    const response = await fetch(`${baseUrl}/api/v1/auth/resetPassword`,{
        method:"PUT",
        body:JSON.stringify(formData),
        headers:{"Content-Type": "application/json"}
    })
    const data = await response.json()
    return data
}