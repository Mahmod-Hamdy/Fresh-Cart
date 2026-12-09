import { Headset, RotateCcw, ShieldCheck, Truck, type LucideIcon } from "lucide-react";

export type StoreBenefit = {
  title: string;
  description: string;
  icon: LucideIcon;
  /** Full Tailwind classes for the icon and its circle, so Tailwind can find them */
  iconClassName: string;
};

export const storeBenefits: StoreBenefit[] = [
  {
    title: "Free Shipping",
    description: "On orders over 500 EGP",
    icon: Truck,
    iconClassName: "bg-blue-50 text-blue-600",
  },
  {
    title: "Secure Payment",
    description: "100% secure transactions",
    icon: ShieldCheck,
    iconClassName: "bg-green-50 text-green-600",
  },
  {
    title: "Easy Returns",
    description: "14-day return policy",
    icon: RotateCcw,
    iconClassName: "bg-orange-50 text-orange-500",
  },
  {
    title: "24/7 Support",
    description: "Dedicated support team",
    icon: Headset,
    iconClassName: "bg-purple-50 text-purple-600",
  },
];
