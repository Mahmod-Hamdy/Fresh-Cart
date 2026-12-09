const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function getAllReviews() {
    const response = await fetch(`${baseUrl}/api/v1/reviews`)
    const data = await response.json()
    return data
}