export type PromotionalOffer = {
  badge: string;
  title: string;
  description: string;
  discount: string;
  code: string;
  cta: { label: string; href: string };
  /** Full Tailwind classes for the card gradient, so Tailwind can find them */
  gradientClassName: string;
  /** Full Tailwind classes for the CTA text color */
  ctaClassName: string;
};

export const promotionalOffers: PromotionalOffer[] = [
  {
    badge: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    description: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    cta: { label: "Shop Now", href: "/products" },
    gradientClassName: "bg-linear-to-br from-emerald-500 to-green-700",
    ctaClassName: "text-green-700",
  },
  {
    badge: "✨ New Arrivals",
    title: "Exotic Vegetables",
    description: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    cta: { label: "Explore Now", href: "/products" },
    gradientClassName: "bg-linear-to-br from-orange-400 to-rose-500",
    ctaClassName: "text-orange-600",
  },
];
