import { getIdOfUser } from "@/actions/id of user/getIDOfUser.action"
const baseUrl = process.env.NEXT_PUBLIC_BASE_URL
export async function getUserOrders(){
    const idOfUser = await getIdOfUser()
    const response = await fetch(`${baseUrl}/api/v1/orders/user/${idOfUser}`,{
        method:"GET",
        headers:{
            "Content-Type": "application/json"
        }
    })
    const data = await response.json()
    if (!response.ok){
        throw new Error(data.message || "Failed to get orders")
    } 
    return data
}