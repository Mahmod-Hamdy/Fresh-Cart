import { Leaf, Tag, Truck, type LucideIcon } from "lucide-react";

export type NewsletterPerk = {
  label: string;
  icon: LucideIcon;
};

export const newsletterPerks: NewsletterPerk[] = [
  { label: "Fresh Picks Weekly", icon: Leaf },
  { label: "Free Delivery Codes", icon: Truck },
  { label: "Members-Only Deals", icon: Tag },
];

export type AppStoreLink = {
  store: "apple" | "google";
  caption: string;
  name: string;
  /** PLACEHOLDER: replace with the real store listing URL once the app is published */
  href: string;
};

export const appStoreLinks: AppStoreLink[] = [
  { store: "apple", caption: "DOWNLOAD ON", name: "App Store", href: "#" },
  { store: "google", caption: "GET IT ON", name: "Google Play", href: "#" },
];
