import Image from "next/image";
import Link from "next/link";
import {   Star } from "lucide-react";
import getFeatureProduct from "@/services/home/featuredProducts.service";
import { FeaturedProductsInterface } from "@/types/home/featuredProducts.type";
import AddToCartButton from "@/components/shared/AddToCartButton";
import AddToWishList from "@/components/shared/AddToWishListButton";

/** Only the fields this section uses; same names as FeaturedProductsInterface */

export default async function FeaturedProducts() {
  const response = await getFeatureProduct()
  const dataOfFeaturedProducts : FeaturedProductsInterface[]= response.data;
  console.log("Data Of Featured Products In Home:" , dataOfFeaturedProducts)

  const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600";

  const formatPrice = (value: number) => `${value.toLocaleString("en-US")} EGP`;

  return (
    <section aria-labelledby="featured-products-heading" className="w-full bg-white py-8 sm:py-10">
      <div className="container mx-auto px-4">
        <div className="mb-6 flex items-center gap-3 sm:mb-8">
          <span aria-hidden="true" className="h-7 w-1.5 shrink-0 rounded-full bg-green-600 sm:h-8" />
          <h2 id="featured-products-heading" className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Featured <span className="text-green-600">Products</span>
          </h2>
        </div>
        {/* 1 card on mobile, 3 on medium screens, 5 on large screens */}
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {dataOfFeaturedProducts.map((product) => {
            const href = `/products/${product._id}`;
            const salePrice =
              typeof product.priceAfterDiscount === "number" &&
              product.priceAfterDiscount < product.price
                ? product.priceAfterDiscount
                : null;
            const discountPercent =
              salePrice !== null
                ? Math.round(((product.price - salePrice) / product.price) * 100)
                : 0;
            const filledStars = Math.round(product.ratingsAverage);
            return (
              <li key={product._id} className="min-w-0">
                <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  {/* Same destination as the title link, so it is hidden from keyboard and screen readers */}
                  <Link
                    href={href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative mb-4 block h-60 w-full md:aspect-square md:h-auto"
                  >
                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 100vw"
                      className="object-contain"
                    />
                  </Link>

                  {salePrice !== null && (
                    <span className="absolute top-3 left-3 rounded-md bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
                      -{discountPercent}%
                    </span>
                  )}

                  <div className="absolute top-3 right-3 flex flex-col gap-2">
                      <AddToWishList productId={product._id}/>
                  </div>

                  <p className="text-xs text-gray-500">{product.category.name}</p>

                  <h3 className="mt-1 min-h-10 text-sm leading-5 font-semibold text-slate-900">
                    <Link
                      href={href}
                      title={product.title}
                      className={`line-clamp-2 hover:text-green-600 ${focusRing}`}
                    >
                      {product.title}
                    </Link>
                  </h3>

                  <p
                    role="img"
                    aria-label={`Rated ${product.ratingsAverage} out of 5 from ${product.ratingsQuantity} reviews`}
                    className="mt-2 flex items-center gap-1.5 text-xs text-gray-500"
                  >
                    <span aria-hidden="true" className="flex">
                      {[0,1,2,3,4].map((index)=> (
                        <Star
                          key={index}
                          className={`size-3.5 ${
                            index < filledStars
                              ? "fill-amber-400 text-amber-400"
                              : "fill-gray-200 text-gray-200"
                          }`}
                        />
                      ))}
                    </span>
                    <span aria-hidden="true">
                      {product.ratingsAverage} ({product.ratingsQuantity})
                    </span>
                  </p>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <p className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                      {salePrice !== null ? (
                        <>
                          <span className="font-bold text-green-600">{formatPrice(salePrice)}</span>
                          <del className="text-sm text-gray-400">
                            <span className="sr-only">Was </span>
                            {formatPrice(product.price)}
                          </del>
                        </>
                      ) : (
                        <span className="font-bold text-slate-900">{formatPrice(product.price)}</span>
                      )}
                    </p>
                    <AddToCartButton productId={product._id}/>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
