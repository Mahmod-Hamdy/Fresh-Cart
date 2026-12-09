const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function getAllBrands(){
    const response = await fetch(`${baseUrl}/api/v1/brands`)
    const data = await response.json()
    return data;
}