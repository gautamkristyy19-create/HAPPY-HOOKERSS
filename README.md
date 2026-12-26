# Happy Hookers — Handmade with Love ♡

A minimal, cozy, and fully responsive e-commerce storefront for **Happy Hookers**, a handmade crochet brand crafted in small batches in India.

## Features

- **Aesthetic Minimal Storefront**: Warm cream (`#FAF6F1`), soft pastel pink (`#F2D5D8`), light beige (`#F0E8DC`), sage green (`#B7C4B1`), and dark brown (`#3E2F27`) palette paired with **Cormorant Garamond** serif headings and **DM Sans** body text.
- **Complete Homepage**: Hero section, Shop by Category grid, Featured Products with INR (₹) pricing, About Happy Hookers story, Special Offer banner (`HAPPY15`), Customer Reviews, Instagram gallery, and minimal Footer.
- **E-commerce Flows**:
  - Product catalog (`/shop`) with live search, category pills, max-price slider, and sorting
  - Product detail pages (`/products/[slug]`) with image gallery, yarn shade picker, quantity selector, craft specs, and related items
  - Shopping cart (`/cart`) with quantity controls and promo codes (`LOVE10`, `HAPPY15`)
  - Wishlist (`/wishlist`) synced across header & product cards
  - Checkout (`/checkout`) with shipping details, UPI/Card/COD options, and order confirmation
  - User account (`/account`) with signup, login, and order history
  - Brand pages: About (`/about`), Contact & Custom Orders (`/contact`), Privacy Policy (`/privacy-policy`), and Shipping & Returns (`/shipping-returns`)
- **Supabase Ready**: Includes complete PostgreSQL schema, Row Level Security (RLS) policies, and seeded product catalog in [`supabase/schema.sql`](supabase/schema.sql). Works seamlessly out of the box with local fallback data when Supabase keys are not yet configured.

## Tech Stack

- **Next.js 15** (App Router) & **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Supabase** (`@supabase/supabase-js` & `@supabase/ssr`)
- **Lucide React** icons

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. (Optional) Connect Supabase:
   - Create a project at [supabase.com](https://supabase.com).
   - Run the contents of [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor.
   - Copy `.env.example` to `.env.local` and fill in your credentials:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
     ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## Build for Production

```bash
npm run build
npm start
```
