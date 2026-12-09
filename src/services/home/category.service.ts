const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export default async function getCategories() {
    const response = await fetch(`${baseUrl}/api/v1/categories`)
    const data =await response.json();
    return data
}