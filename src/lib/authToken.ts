import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { connection } from "next/server";

export async function getMyToken(){
    await connection()
    // const token = (await cookies()).get("next-auth.session-token")?.value
    // 
    const cookieStore = await cookies()
    const token =
        cookieStore.get("__Secure-next-auth.session-token")?.value ??
        cookieStore.get("next-auth.session-token")?.value
// 
    if(!token){
        throw new Error("Please login to add this product to your cart")
    }
    const decodeMyToken = await decode({token : token , secret : process.env.AUTH_SECRET !})
    // console.log(decodeMyToken)
    return decodeMyToken!.token as string
}
export async function getUserData(){
    await connection()
    // const token = (await cookies()).get("next-auth.session-token")?.value

    // 
    const cookieStore = await cookies()
    const token =
        cookieStore.get("__Secure-next-auth.session-token")?.value ??
        cookieStore.get("next-auth.session-token")?.value
        // 
    const decodeMyToken = await decode({token : token , secret : process.env.AUTH_SECRET !})
    // console.log(decodeMyToken)
    return decodeMyToken
}