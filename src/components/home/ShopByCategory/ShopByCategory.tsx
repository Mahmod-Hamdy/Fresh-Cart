import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import getCategories from "@/services/home/category.service";
import { AllCategoriesI } from "@/types/home/allCategories.type";
import { cacheLife } from "next/cache";


export default async function ShopByCategory() {
  "use cache"
  cacheLife("days")
  const response = await getCategories()
  const dataOfCategories:AllCategoriesI[] = response.data
  console.log("Data Of Categories In Home: " ,dataOfCategories)
  return (
    <section aria-labelledby="shop-by-category-heading" className="w-full bg-white py-8 sm:py-10">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 sm:mb-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-7 w-1.5 shrink-0 rounded-full bg-green-600 sm:h-8" />
            <h2
              id="shop-by-category-heading"
              className="text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              Shop By <span className="text-green-600">Category</span>
            </h2>
          </div>

          <Link
            href={"/categories"}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-600 hover:text-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 sm:text-base"
          >
            View All Categories
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {dataOfCategories.map((oneItem ) => (
            <li key={oneItem._id} className="min-w-0">
              <Link
                href={"/music"}
                className="flex h-full flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600 sm:p-5"
              >
                <Image
                  src={oneItem.image}
                  alt={`${oneItem.name} category`}
                  width={80}
                  height={80}
                  sizes="80px"
                  className="size-20 rounded-full object-cover"
                />
                <h3 className="text-sm font-medium text-slate-900 sm:text-base">{oneItem.name}</h3>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
