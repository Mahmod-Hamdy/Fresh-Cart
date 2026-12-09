const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export default async function getFeatureProduct(){
    const response = await fetch(`${baseUrl}/api/v1/products`)
    const data = await response.json()
    return data;
}