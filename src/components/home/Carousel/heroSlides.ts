export type HeroSlide = {
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

export const heroSlides: HeroSlide[] = [
  {
    title: "Fresh Products Delivered to your Door",
    subtitle: "Get 20% off your first order",
    primaryCta: { label: "Shop Now", href: "/products" },
    secondaryCta: { label: "View Deals", href: "/deals" },
  },
  {
    title: "Premium Quality Guaranteed",
    subtitle: "Fresh from farm to your table",
    primaryCta: { label: "Shop Now", href: "/products" },
    secondaryCta: { label: "Learn More", href: "/about" },
  },
  {
    title: "Fast & Free Delivery",
    subtitle: "Same day delivery available",
    primaryCta: { label: "Order Now", href: "/products" },
    secondaryCta: { label: "Delivery Info", href: "/shipping" },
  },
];
