import HeroCarousel from "@/components/home/Carousel/HeroCarousel";
import StoreBenefits from './../components/home/StoreBenefits/Store.Benefits';
import PromotionalOffers from "@/components/home/PromotionalOffers/Promotional.Offers";
import NewsletterAppPromo from './../components/home/NewsletterAppPromo/NewsletterAppPromo';
import ShopByCategory from "@/components/home/ShopByCategory/ShopByCategory";
import FeaturedProducts from "@/components/home/featured-products/FeaturedProducts";
import { Suspense } from "react";
import FeaturedProductsSkeleton from "@/components/home/featured-products/FeaturedProductsSkeleton";



export default  function Home(){
  return (
    <>
    <HeroCarousel/>
    <StoreBenefits/>
    <ShopByCategory/>
    <PromotionalOffers/>
    <Suspense fallback=<FeaturedProductsSkeleton/> >
    <FeaturedProducts/>
    </Suspense>
    <NewsletterAppPromo/>
    </>
  );
}
