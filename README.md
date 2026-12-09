# 🛒 FreshCart — E-Commerce Web App

FreshCart is an e-commerce web app built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS 4**. Users can browse products, categories and brands, manage a cart and a wishlist, check out with cash on delivery or online payment, and manage their account, addresses and orders.

> Built as part of the Route Academy front-end track.

---

## ✨ Features

### 🛍️ Shopping
- **Home page** with a hero carousel, store benefits, shop-by-category, promotional offers, featured products and a newsletter section
- **All products** listing and a **product details** page with reviews
- **Categories** (Electronics, Men's Fashion, Women's Fashion, Beauty & Health) and **brands** pages
- **Cart**: add and remove items, change quantities, clear the cart
- **Wishlist**: add and remove items, move items from the wishlist to the cart
- **Checkout** with **cash on delivery** or **online payment** (Stripe checkout session)
- **My Orders** page with the user's order history

### 🔐 Authentication & Account
- **Sign up / Log in** with email and password through **NextAuth**
- **Google** and **Facebook** login
- **Forgot password** flow in steps: email → verification code → new password
- **Protected routes** through the Next.js `proxy` (cart, wishlist, orders), and logged-in users are redirected away from the login and sign-up pages
- **Account settings**: update profile data, change password, and add or remove addresses

### 🎨 UI / UX
- Responsive design with **Tailwind CSS** and **shadcn/ui** components
- Form validation with **React Hook Form** and **Zod**
- Toast notifications, loading skeletons and spinners
- A custom **404** page, plus Contact Us, Privacy Policy and Terms of Service pages

---

## 🧰 Tech Stack

| Category        | Tools |
|-----------------|-------|
| Framework       | Next.js 16 (App Router, Server Actions, React Compiler) |
| Language        | TypeScript |
| UI              | React 19, Tailwind CSS 4, shadcn/ui, Base UI, Lucide icons |
| State           | React Context, Redux Toolkit |
| Auth            | NextAuth (Credentials, Google, Facebook) |
| Forms           | React Hook Form, Zod |
| Sliders         | Swiper |
| Notifications   | Sonner, React Hot Toast |

---

## 📁 Project Structure

```
src/
├── app/          # Routes and pages (App Router)
├── actions/      # Server Actions that need the user's token (cart, wishlist, checkout, profile, addresses)
├── services/     # Public API calls (products, categories, brands, reviews, auth)
├── components/   # UI components (ui, layout, shared, page-specific)
├── context/      # React Context providers (Auth, Cart, WishList)
├── lib/          # NextAuth options, Zod schemas, helpers
├── types/        # TypeScript types
└── proxy.ts      # Route protection
```

The full annotated tree is in [`Folder Structure/my.folder.structure.txt`](Folder%20Structure/my.folder.structure.txt).

---

## 🚀 Getting Started

### 1. Clone the repo and install the dependencies
```bash
git clone <repo-url>
cd fresh-cart
npm install
```

### 2. Create a `.env.local` file in the project root
```env
NEXT_PUBLIC_BASE_URL=<backend-api-base-url>
NEXTAUTH_URL=http://localhost:3000
AUTH_SECRET=<your-secret>

GOOGLE_CLIENT_ID=<google-client-id>
GOOGLE_CLIENT_SECRET=<google-client-secret>

FACEBOOK_CLIENT_ID=<facebook-client-id>
FACEBOOK_CLIENT_SECRET=<facebook-client-secret>
```

### 3. Start the development server
```bash
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000).

### Available scripts
| Script          | Description                 |
|-----------------|-----------------------------|
| `npm run dev`   | Start the dev server        |
| `npm run build` | Build for production        |
| `npm run start` | Run the production build    |
| `npm run lint`  | Run ESLint                  |

---

## 👤 Author

**Mahmoud Hamdy** — [GitHub @Mahmod-Hamdy](https://github.com/Mahmod-Hamdy)
