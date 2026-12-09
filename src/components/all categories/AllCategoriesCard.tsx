import Image from 'next/image'
import { cacheLife } from 'next/cache'
import { getAllCategories } from '@/services/all categories/getAllcategories.services'
import { CategoryDataInterface } from '@/types/all categories/allCategories.type'

export default async function AllCategoriesCard() {
    'use cache'
    cacheLife('days')
const response = await getAllCategories()
console.log(response.data)
    const categories:CategoryDataInterface[]=response.data
    return (
        <section aria-label="All categories" className="w-full bg-gray-50 py-8 sm:py-10 lg:py-12">
        <div className="container mx-auto px-4">
            <ul className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 lg:gap-6">
            {categories.map((category) => (
                <li key={category._id} className="min-w-0">
                <article className="group flex h-full flex-col items-center gap-4 rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5">
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-gray-50">
                    <Image
                        src={category.image}
                        alt={`${category.name} category`}
                        fill
                        sizes="(min-width: 1024px) 20vw, (min-width: 768px) 25vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    </div>
                    <h3 className="wrap-break-word text-sm font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-600 sm:text-base">
                    {category.name}
                    </h3>
                </article>
                </li>
            ))}
            </ul>
        </div>
        </section>
    )
}
