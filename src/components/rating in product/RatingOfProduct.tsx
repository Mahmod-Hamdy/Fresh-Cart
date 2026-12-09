import React from 'react'
import { Star } from 'lucide-react'
import { getReviewsForSpecificProduct } from '@/services/reviews/getReviewsForSpecificProduct.services'
import { ReviewForSpecificProductInterface } from '@/types/reviews/reviewsForSpecificProduct.type'

const ratingData = {
    averageRating: 4,
    totalReviews: 40,
    // Percentage of reviews per star rating, from 5 stars down to 1 star.
    distribution: [
        { stars: 5, percentage: 25 },
        { stars: 4, percentage: 60 },
        { stars: 3, percentage: 25 },
        { stars: 2, percentage: 5 },
        { stars: 1, percentage: 5 },
    ],
}

const MAX_STARS = 5

const focusRing =
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600'

export default async function RatingOfProduct({productId}:{productId: string}) {
    const id = productId
    console.log(id)
    const { averageRating, distribution } = ratingData
    const filledStars = Math.round(averageRating)
    const response:ReviewForSpecificProductInterface = await getReviewsForSpecificProduct(id)
    console.log(response,"reviews of product")
    return (
        <section className="w-full overflow-hidden bg-white shadow-sm">
        {/* Ratings */}
        <div className="p-4 sm:p-6">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
            {/* Summary */}
            <div className="flex shrink-0 flex-col items-center text-center md:w-40">
                <p className="text-5xl font-bold text-gray-900">{averageRating}</p>
                <div
                className="mt-2 flex"
                role="img"
                aria-label={`Rated ${averageRating} out of ${MAX_STARS}`}
                >
                {Array.from({ length: MAX_STARS }, (_, index) => (
                    <Star
                    key={index}
                    aria-hidden="true"
                    className={`size-5 text-amber-400 ${index < filledStars ? 'fill-amber-400' : 'fill-none'}`}
                    />
                ))}
                </div>
                <p className="mt-2 text-sm text-gray-600">
                Based on {response.results} reviews
                </p>
            </div>

            {/* Distribution */}
            <ul className="flex min-w-0 flex-1 flex-col gap-4">
                {distribution.map(({ stars, percentage }) => (
                <li key={stars} className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="w-12 shrink-0 whitespace-nowrap">{stars} star</span>
                    <div
                    className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-gray-200"
                    role="progressbar"
                    aria-label={`${stars} star reviews`}
                    aria-valuenow={percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    >
                    <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${percentage}%` }}
                    />
                    </div>
                    <span className="w-10 shrink-0 text-right text-gray-600">{percentage}%</span>
                </li>
                ))}
            </ul>
            </div>

            <hr className="my-6 border-gray-200 sm:my-8" />

            {/* Empty reviews state */}
            <div className="flex flex-col items-center px-2 py-6 text-center sm:py-10">
            <Star aria-hidden="true" className="size-10 fill-gray-300 text-gray-300" />
            <p className="mt-3 text-gray-600">Customer reviews will be displayed here.</p>
            <button
                type="button"
                className={`mt-3 rounded font-medium text-green-600 hover:text-green-700 hover:underline ${focusRing}`}
            >
                Write a Review
            </button>
            </div>
        </div>
        </section>
    )
}
