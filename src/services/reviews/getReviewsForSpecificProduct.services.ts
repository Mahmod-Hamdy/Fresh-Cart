const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

export async function getReviewsForSpecificProduct(productId:string) {
    const response = await fetch(`${baseUrl}/api/v1/products/${productId}/reviews`)
    const data = await response.json()
    return data;
}