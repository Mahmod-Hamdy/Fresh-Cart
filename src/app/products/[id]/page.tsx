
import { cacheLife } from "next/cache";
import getProductDetails from "@/services/productDetails/productDetails.servie";
import { productDetailsI } from "@/types/productDetails/productDetails.type";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
    House,
    Star,
    Zap,
    Share2,
    Truck,
    RotateCcw,
    ShieldCheck,
    Check,
    PackageCheck,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SwiperOfProductDetails from "@/components/product details/SwiperOfProductDetails";
import RatingOfProduct from "@/components/rating in product/RatingOfProduct";
import { getReviewsForSpecificProduct } from '@/services/reviews/getReviewsForSpecificProduct.services'
import { ReviewForSpecificProductInterface } from '@/types/reviews/reviewsForSpecificProduct.type'
import { Button } from "@/components/ui/button";
import AddToWishList from "@/components/product details/AddToWishList";
import ProductQuantity from "@/components/product details/ProductCount";

export const instant = false;

async function page({ params }: { params: Promise<{ id: string }> }) {
    "use cache";
    cacheLife("days");
    const { id } = await params;
    console.log("id of product", id);
    const response = await getProductDetails(id);
    const productDetail: productDetailsI = response.data;
    console.log(productDetail);
    const filledStars = Math.round(productDetail.ratingsAverage);
    const reviews:ReviewForSpecificProductInterface = await getReviewsForSpecificProduct(id)
    return (
    <>
        <div className="container mx-auto px-4">
            <Breadcrumb className="my-7">
            <BreadcrumbList>
                <BreadcrumbItem>
                <BreadcrumbLink
                    className="inline-flex gap-1 items-center"
                    href="/"
                >
                    <House className="size-4" />
                    Home
                </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbLink href="/products">All Products</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                <BreadcrumbPage className="font-bold">
                    {productDetail.title}
                </BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
            </Breadcrumb>

            {/* ===================== PRODUCT SUMMARY ===================== */}
            <section className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:gap-8">
            {/* ---------- Gallery ---------- */}
            <div className="min-w-0 lg:col-span-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-4">
                
                <SwiperOfProductDetails images={productDetail.images}/>
                </div>
            </div>

            {/* ---------- Info panel ---------- */}
            <div className="min-w-0 lg:col-span-8">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
                {/* Badges — DATA: category.name / brand.name */}
                <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    {productDetail.category.name}
                    </span>
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {productDetail.brand.name}
                    </span>
                </div>

                {/* Title — DATA: title */}
                <h1 className="mt-4 text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
                    {productDetail.title}
                </h1>

                {/* Rating — DATA: ratingsAverage / ratingsQuantity */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span aria-hidden="true" className="flex">
                    {[0, 1, 2, 3, 4].map((index) => (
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
                    <span className="text-sm text-gray-500">
                    {productDetail.ratingsAverage} (
                    {productDetail.ratingsQuantity})
                    </span>
                </div>

                {/* Price + stock — DATA: price / quantity */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="text-3xl font-bold text-slate-900">
                    {productDetail.price} EGP
                    </span>
                </div>
                <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
                    <span className="size-2 rounded-full bg-green-500" />
                    In Stock
                    </span>
                </div>

                <hr className="my-6 border-gray-100" />

                {/* Description — DATA: description */}
                <p className="text-sm leading-relaxed text-gray-600 sm:text-base">
                    {productDetail.description}
                    
                </p>
                <ProductQuantity productId={id} productDetails={productDetail.quantity} productPrice={productDetail.price}>
                    <Button
                    type="button"
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-5 font-medium text-white transition hover:bg-slate-800 active:scale-[0.98]"
                    >
                    <Zap className="size-5" />
                    Buy Now
                    </Button>
                </ProductQuantity>
                {/* Wishlist / Share */}
                <div className="mt-3 flex gap-3">
                    <AddToWishList productId={id}/>
                    <Button
                    type="button"
                    aria-label="Share product"
                    className="flex shrink-0 items-center justify-center rounded-xl border-2 border-gray-200 px-4 py-5 text-gray-700 transition hover:border-green-300 hover:text-green-600"
                    >
                    <Share2 className="size-5" />
                    </Button>
                </div>

                <hr className="my-6 border-gray-100" />

                {/* Service benefits */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <Truck className="size-5" />
                    </span>
                    <div>
                        <h4 className="text-sm font-medium text-slate-900">
                        Free Delivery
                        </h4>
                        <p className="text-xs text-gray-500">Orders over $50</p>
                    </div>
                    </div>
                    <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <RotateCcw className="size-5" />
                    </span>
                    <div>
                        <h4 className="text-sm font-medium text-slate-900">
                        30 Days Return
                        </h4>
                        <p className="text-xs text-gray-500">Money back</p>
                    </div>
                    </div>
                    <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <ShieldCheck className="size-5" />
                    </span>
                    <div>
                        <h4 className="text-sm font-medium text-slate-900">
                        Secure Payment
                        </h4>
                        <p className="text-xs text-gray-500">100% Protected</p>
                    </div>
                    </div>
                </div>
                </div>
            </div>
            </section>

            {/* ===================== TABS SECTION ===================== */}
            <section className="pb-10">
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <Tabs defaultValue="overview" className="gap-0">
                <TabsList
                    variant="line"
                    className="flex! h-auto! w-full! justify-start! gap-0! overflow-x-auto rounded-none! border-b border-gray-200 p-0!"
                >
                    <TabsTrigger
                    value="productDetails"
                    className="h-auto! gap-2 flex-none! shrink-0 rounded-none! border-0! border-b-2! border-transparent! px-5! py-4! text-sm font-medium text-gray-600! hover:bg-gray-50 hover:text-green-600! after:hidden! data-active:border-green-600! data-active:bg-green-50/60! data-active:text-green-600! sm:px-6!"
                    >
                    <PackageCheck />
                    Product Details
                    </TabsTrigger>
                    <TabsTrigger
                    value="reviews"
                    className="h-auto! gap-2 flex-none! shrink-0 rounded-none! border-0! border-b-2! border-transparent! px-5! py-4! text-sm font-medium text-gray-600! hover:bg-gray-50 hover:text-green-600! after:hidden! data-active:border-green-600! data-active:bg-green-50/60! data-active:text-green-600! sm:px-6!"
                    >
                    <Star />
                    Reviews ({reviews.results})
                    </TabsTrigger>
                    <TabsTrigger
                    value="ShippingReturns"
                    className="h-auto! gap-2 flex-none! shrink-0 rounded-none! border-0! border-b-2! border-transparent! px-5! py-4! text-sm font-medium text-gray-600! hover:bg-gray-50 hover:text-green-600! after:hidden! data-active:border-green-600! data-active:bg-green-50/60! data-active:text-green-600! sm:px-6!"
                    >
                    <Truck />
                    Shipping & Returns
                    </TabsTrigger>
                    
                </TabsList>
                {/* Tabs Of ProductDetails */}
                <TabsContent value="productDetails">
                    
                    <div className="p-5 sm:p-6">
                    <h3 className="mb-3 text-lg font-semibold text-slate-900">
                        About this Product
                    </h3>
                    {/* DATA: description */}
                    <p className="leading-relaxed text-gray-600">
                        {productDetail.description}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                        {/* Product information */}
                        <div className="rounded-lg bg-gray-50 p-4">
                        <h4 className="mb-3 font-medium text-slate-900">
                            Product Information
                        </h4>
                        <ul className="space-y-2 text-sm">
                            <li className="flex justify-between gap-4">
                            <span className="text-gray-500">Category</span>
                            <span className="text-right font-medium text-slate-900">
                                {productDetail.category.name}
                            </span>
                            </li>
                            <li className="flex justify-between gap-4">
                            <span className="text-gray-500">Subcategory</span>
                            <span className="text-right font-medium text-slate-900">
                                {productDetail.subcategory[0].name}
                            </span>
                            </li>
                            <li className="flex justify-between gap-4">
                            <span className="text-gray-500">Brand</span>
                            <span className="text-right font-medium text-slate-900">
                                {productDetail.brand.name}
                            </span>
                            </li>
                            <li className="flex justify-between gap-4">
                            <span className="text-gray-500">Items Sold</span>
                            <span className="text-right font-medium text-slate-900">
                                {productDetail.sold}+ Sold
                            </span>
                            </li>
                        </ul>
                        </div>
                        {/* Key features */}
                        <div className="rounded-lg bg-gray-50 p-4">
                        <h4 className="mb-3 font-medium text-slate-900">
                            Key Features
                        </h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li className="flex items-center gap-2">
                            <Check className="size-4 shrink-0 text-green-600" />
                            Premium Quality Product
                            </li>
                            <li className="flex items-center gap-2">
                            <Check className="size-4 shrink-0 text-green-600" />
                            100% Authentic Guarantee
                            </li>
                            <li className="flex items-center gap-2">
                            <Check className="size-4 shrink-0 text-green-600" />
                            Fast &amp; Secure Packaging
                            </li>
                            <li className="flex items-center gap-2">
                            <Check className="size-4 shrink-0 text-green-600" />
                            Quality Tested
                            </li>
                        </ul>
                        </div>
                    </div>
                </div>
                    </TabsContent>
                    {/* Tabs Of Reviews */}
                <TabsContent value="reviews">
                    <RatingOfProduct productId={id}/>
                    </TabsContent>
                <TabsContent value="ShippingReturns">
                    <div className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
                        {/* Shipping Information */}
                        <div className="rounded-xl bg-linear-to-br from-green-50 to-green-100/70 p-4 sm:p-6">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white sm:size-12">
                            <Truck className="size-5 sm:size-6" />
                            </span>
                            <h4 className="font-semibold text-slate-900 sm:text-lg">
                            Shipping Information
                            </h4>
                        </div>
                        <ul className="space-y-3 text-sm text-gray-700">
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            Free shipping on orders over $50
                            </li>
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            Standard delivery: 3-5 business days
                            </li>
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            Express delivery available (1-2 business days)
                            </li>
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            Track your order in real-time
                            </li>
                        </ul>
                        </div>

                        {/* Returns & Refunds */}
                        <div className="rounded-xl bg-linear-to-br from-green-50 to-green-100/70 p-4 sm:p-6">
                        <div className="mb-4 flex items-center gap-3">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white sm:size-12">
                            <RotateCcw className="size-5 sm:size-6" />
                            </span>
                            <h4 className="font-semibold text-slate-900 sm:text-lg">
                            Returns &amp; Refunds
                            </h4>
                        </div>
                        <ul className="space-y-3 text-sm text-gray-700">
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            30-day hassle-free returns
                            </li>
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            Full refund or exchange available
                            </li>
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            Free return shipping on defective items
                            </li>
                            <li className="flex items-start gap-2">
                            <Check className="mt-0.5 size-4 shrink-0 text-green-600" />
                            Easy online return process
                            </li>
                        </ul>
                        </div>
                    </div>

                    {/* Buyer Protection Guarantee */}
                    <div className="mt-4 flex flex-col items-start gap-3 rounded-xl bg-gray-50 p-4 sm:mt-6 sm:flex-row sm:items-center sm:gap-4 sm:p-6">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 sm:size-14">
                        <ShieldCheck className="size-6 sm:size-7" />
                        </span>
                        <div>
                        <h4 className="mb-1 font-semibold text-slate-900 sm:text-lg">
                            Buyer Protection Guarantee
                        </h4>
                        <p className="text-sm leading-relaxed text-gray-600">
                            Get a full refund if your order doesn&apos;t arrive or isn&apos;t as described. We ensure your shopping experience is safe and secure.
                        </p>
                        </div>
                    </div>
                    </div>
                    </TabsContent>
            </Tabs>
            {/* Tab content */}
                
            </div>
        </section>

        {/* ===================== YOU MAY ALSO LIKE ===================== */}
        {/* <section className="pb-12">
            <div className="mb-6 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                <span
                    aria-hidden="true"
                    className="h-7 w-1.5 shrink-0 rounded-full bg-green-600 sm:h-8"
                />
                <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                    You May Also <span className="text-green-600">Like</span>
                </h2>
                </div>
                
                <div className="flex shrink-0 gap-2">
                <button
                    type="button"
                    aria-label="Previous"
                    className="flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm hover:border-green-600 hover:text-green-600"
                >
                    <ChevronLeft className="size-5" />
                </button>
                <button
                    type="button"
                    aria-label="Next"
                    className="flex size-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm hover:border-green-600 hover:text-green-600"
                >
                    <ChevronRight className="size-5" />
                </button>
                </div>
            </div>

            
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
                <li className="min-w-0">
                <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                    <div className="relative mb-4 aspect-square w-full">
                    
                    <img
                        src="https://placehold.co/300x300/png?text=Product"
                        alt="Product"
                        className="h-full w-full object-contain"
                    />
                    </div>
                    
                    <span className="absolute top-3 left-3 rounded-md bg-red-500 px-2 py-0.5 text-xs font-semibold text-white">
                    -20% 
                    </span>

                    <p className="text-xs text-gray-500">
                    Women&apos;s Fashion 
                    </p>
                    <h3 className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 font-semibold text-slate-900">
                    Woman Shawl
                    </h3>
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="flex">
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                        <Star className="size-3.5 fill-gray-200 text-gray-200" />
                    </span>
                    <span>4.8 (18) </span>
                    </div>
                    <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <p className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                        <span className="font-bold text-green-600">
                        119 EGP 
                        </span>
                        <del className="text-sm text-gray-400">
                        149 EGP 
                        </del>
                    </p>
                    <button
                        type="button"
                        aria-label="Add to cart"
                        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white shadow-sm hover:bg-green-700"
                    >
                        <Plus className="size-5" />
                    </button>
                    </div>
                </article>
                </li>
            </ul>
        </section> */}
        </div>
        </>
    );
}

export default page;
