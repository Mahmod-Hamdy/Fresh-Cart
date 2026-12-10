import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";
import TopBar from './../components/layout/TopBar';
import Navbar from './../components/layout/Navbar';
import Footer from './../components/layout/Footer';
import BottomNavBar from './../components/layout/BottomNavBar';
import { Toaster } from 'sonner';
import AuthContextProvider from "@/context/AuthContext";
import { Suspense } from "react";
import CartContextProvider from "@/context/CartContext";
import WishListContextProvider from "@/context/WishListContext";
import AddToCartFromWishListProvider from "@/context/AddToCartFromWishList";


const exo = Exo({
  subsets: ["latin"],
  variable: "--font-exo",
});

export const metadata: Metadata = {
  title: "Fresh Cart",
  description: "Fresh Cart is an online grocery store to shop fresh products, manage your cart and wishlist, and check out easily.",
  authors: [{ name: "Mahmoud Hamdy Badawy", url: "https://github.com/Mahmod-Hamdy" }],
  creator: "Mahmoud Hamdy Badawy",
  verification:{
    google:"qHOu07Wzu_QzOPPwDzegp1tfHR7_byxjUnTbSqskVI4"
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${exo.variable} font-sans h-full antialiased`}
    >
      <body className="min-h-full flex flex-col ">
        <AuthContextProvider>
          <CartContextProvider>
            <WishListContextProvider>
              <AddToCartFromWishListProvider>
          <TopBar/>
        <Suspense fallback={<div className="h-18.25 border-b" />}>
          <Navbar />
        </Suspense>
        <Toaster
        position="top-center"
          richColors
          style={
            {
              fontFamily: "var(--font-exo)",
              "--border-radius": "0.75rem",
              "--normal-bg": "#ffffff",
              "--normal-border": "#e5e7eb",
              "--normal-text": "#111827",
              "--success-bg": "#f0fdf4",
              "--success-border": "#bbf7d0",
              "--success-text": "#15803d",
              "--error-bg": "#fef2f2",
              "--error-border": "#fecaca",
              "--error-text": "#dc2626",
              "--warning-bg": "#fffbeb",
              "--warning-border": "#fde68a",
              "--warning-text": "#b45309",
              "--info-bg": "#ffffff",
              "--info-border": "#e5e7eb",
              "--info-text": "#111827",
            } as React.CSSProperties
          }
          toastOptions={{
            classNames: {
              toast: "shadow-lg text-sm font-medium",
              description: "text-gray-600",
            },
          }}
        />
        {children}
        <Footer/>
        <Suspense fallback={<div className="h-18.25 border-t" />}>
        <BottomNavBar/>
        </Suspense>
        </AddToCartFromWishListProvider>
        </WishListContextProvider>
        </CartContextProvider>
        </AuthContextProvider>
        </body>
    </html>
  );
}
