-- Happy Hookers — Supabase Database Schema
-- Handmade with Love ♡
-- Run this SQL in your Supabase project's SQL Editor to set up tables, RLS policies, and seed data.

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. Products Table
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null check (category in (
    'bags',
    'pouches',
    'airpods-case',
    'crochet-bags',
    'tote-bags',
    'flower-bags',
    'keychains',
    'scrunchies',
    'crochet-accessories',
    'custom-orders'
  )),
  price integer not null check (price > 0), -- Price in INR (whole rupees)
  original_price integer,
  rating numeric(2,1) not null default 5.0,
  review_count integer not null default 0,
  short_description text not null,
  description text not null,
  dimensions text not null,
  material text not null default '100% Combed Cotton Yarn',
  care_instructions text not null default 'Gentle hand wash in cool water. Lay flat to dry in shade.',
  making_time text not null default '3–5 business days',
  colors jsonb not null default '[]'::jsonb,
  images jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  is_new boolean not null default false,
  in_stock boolean not null default true,
  stock_count integer not null default 10,
  created_at timestamptz not null default now()
);

-- 2. User Profiles Table (linked to Supabase Auth)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  address_line1 text,
  city text,
  state text,
  pincode text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create profile when a new user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 3. Wishlist Table
create table if not exists public.wishlists (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_slug text not null references public.products(slug) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, product_slug)
);

-- 4. Cart Items Table
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_slug text not null references public.products(slug) on delete cascade,
  color text not null default 'Cream',
  quantity integer not null check (quantity > 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, product_slug, color)
);

-- 5. Orders Table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  shipping_address text not null,
  city text not null,
  state text not null,
  pincode text not null,
  payment_method text not null check (payment_method in ('upi', 'card', 'cod')),
  subtotal integer not null,
  shipping_fee integer not null default 0,
  discount integer not null default 0,
  total integer not null,
  status text not null default 'confirmed' check (status in ('confirmed', 'handcrafting', 'shipped', 'delivered', 'cancelled')),
  notes text,
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

-- 6. Custom Order & Contact Inquiries Table
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  inquiry_type text not null default 'general' check (inquiry_type in ('general', 'custom-order', 'bulk-gifting')),
  message text not null,
  created_at timestamptz not null default now()
);

-- Row Level Security (RLS)
alter table public.products enable row level security;
alter table public.profiles enable row level security;
alter table public.wishlists enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.inquiries enable row level security;

-- Public read access for products
create policy "Products are viewable by everyone"
  on public.products for select using (true);

-- Profile policies
create policy "Users can view their own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);

-- Wishlist policies
create policy "Users can view their own wishlist"
  on public.wishlists for select using (auth.uid() = user_id);
create policy "Users can add to their own wishlist"
  on public.wishlists for insert with check (auth.uid() = user_id);
create policy "Users can remove from their own wishlist"
  on public.wishlists for delete using (auth.uid() = user_id);

-- Cart policies
create policy "Users can view their own cart"
  on public.cart_items for select using (auth.uid() = user_id);
create policy "Users can add to their own cart"
  on public.cart_items for insert with check (auth.uid() = user_id);
create policy "Users can update their own cart"
  on public.cart_items for update using (auth.uid() = user_id);
create policy "Users can delete from their own cart"
  on public.cart_items for delete using (auth.uid() = user_id);

-- Order policies
create policy "Users can view their own orders"
  on public.orders for select using (auth.uid() = user_id);
create policy "Authenticated users or guests can place orders"
  on public.orders for insert with check (auth.uid() = user_id or user_id is null);

-- Inquiries policy (anyone can submit a contact/custom order request)
create policy "Anyone can submit inquiries"
  on public.inquiries for insert with check (true);

-- Seed Featured Handmade Crochet Products
insert into public.products (
  slug, name, category, price, original_price, rating, review_count,
  short_description, description, dimensions, material, making_time,
  colors, images, is_featured, is_new, stock_count
) values
(
  'meadow-daisy-tote',
  'Meadow Daisy Tote Bag',
  'tote-bags',
  1499,
  1799,
  4.9,
  48,
  'Handwoven cream cotton tote with blooming daisies and sage leaves.',
  'Crafted stitch by stitch from soft 100% combed cotton yarn, our Meadow Daisy Tote is roomy enough for books, your journal, a water bottle, and everyday essentials. Finished with sturdy braided handles and a soft unbleached cotton lining.',
  '32 cm × 28 cm · Strap drop 26 cm',
  '100% Combed Cotton Yarn with Cotton Lining',
  '4–6 business days',
  '[{"name":"Cream & Sage","hex":"#FAF6F1"},{"name":"Blush & Cream","hex":"#F2D5D8"},{"name":"Oatmeal","hex":"#E2D5C4"}]'::jsonb,
  '["/images/cat-tote-bags.jpg","/images/hero-crochet.jpg","/images/prod-checker-bag.jpg"]'::jsonb,
  true, true, 12
),
(
  'blush-petal-shoulder-bag',
  'Blush Petal Shoulder Bag',
  'crochet-bags',
  1299,
  null,
  4.8,
  36,
  'Soft pastel pink ribbed baguette bag designed for effortless daily charm.',
  'A dreamy everyday shoulder bag with delicate ribbed texture that holds its gentle rounded silhouette. Features a hidden magnetic snap closure and a comfortable wide crocheted strap that sits lightly on your shoulder.',
  '24 cm × 15 cm × 7 cm · Strap drop 22 cm',
  'Soft Mercerized Cotton Cord',
  '3–5 business days',
  '[{"name":"Pastel Blush","hex":"#F2D5D8"},{"name":"Warm Cream","hex":"#FAF6F1"},{"name":"Sage Mist","hex":"#B7C4B1"}]'::jsonb,
  '["/images/cat-crochet-bags.jpg","/images/cat-custom-orders.jpg"]'::jsonb,
  true, false, 8
),
(
  'rose-garden-flower-pouch',
  'Rose Garden Flower Pouch',
  'flower-bags',
  1699,
  1999,
  5.0,
  29,
  'Dreamy off-white mini bag embellished with 3D pastel pink roses.',
  'Our signature keepsake piece. Each tiny rosebud and sage leaf is crocheted individually and hand-sewn onto an airy off-white mini pouch. Perfect for brunches, weddings, festive evenings, or thoughtful gifting.',
  '20 cm × 16 cm · Wrist/shoulder strap',
  'Fine Combed Cotton & Satin Ribbon Tie',
  '5–7 business days',
  '[{"name":"Ivory & Blush","hex":"#F5ECE6"},{"name":"Sage & Cream","hex":"#C5D1BF"}]'::jsonb,
  '["/images/hero-crochet.jpg","/images/cat-tote-bags.jpg"]'::jsonb,
  true, true, 6
),
(
  'sage-willow-bucket-bag',
  'Sage Willow Bucket Bag',
  'crochet-bags',
  1599,
  null,
  4.9,
  24,
  'Earth-toned sage green drawstring bucket bag with a tiny daisy charm.',
  'Inspired by quiet morning gardens, the Sage Willow Bucket Bag combines relaxed structure with intricate hand-crocheted stitches. Finished with a braided cream drawstring cord and a removable crochet daisy bag charm.',
  '21 cm × 22 cm · Base diameter 16 cm',
  '100% Organic Cotton Yarn',
  '4–6 business days',
  '[{"name":"Sage Green","hex":"#B7C4B1"},{"name":"Sand Beige","hex":"#DED2C3"},{"name":"Soft Cream","hex":"#FAF6F1"}]'::jsonb,
  '["/images/prod-sage-bucket.jpg","/images/cat-custom-orders.jpg"]'::jsonb,
  true, true, 9
),
(
  'pastel-checker-mini-tote',
  'Pastel Checker Mini Tote',
  'tote-bags',
  1349,
  1549,
  4.8,
  31,
  'Blush pink and cream granny-square checked tote for sweet outings.',
  'Playful yet timeless, this checkerboard tote pairs classic granny-square craftsmanship with a soft pastel palette. Lightweight, foldable, and surprisingly spacious for your phone, wallet, sunglasses, and lip balm.',
  '25 cm × 22 cm · Strap drop 18 cm',
  '100% Combed Cotton Yarn',
  '4–5 business days',
  '[{"name":"Blush & Cream","hex":"#F2D5D8"},{"name":"Sage & Cream","hex":"#B7C4B1"}]'::jsonb,
  '["/images/prod-checker-bag.jpg","/images/cat-tote-bags.jpg"]'::jsonb,
  true, false, 10
),
(
  'sweet-tulip-keychain-duo',
  'Sweet Tulip Keychain Duo',
  'keychains',
  449,
  549,
  4.9,
  62,
  'Pair of hand-crocheted pastel tulips with matte gold clasps.',
  'Clip a little handmade happiness onto your tote bag, keys, or backpack. This duo includes one blush pink tulip and one creamy ivory tulip, each finished with delicate sage leaves and tarnish-resistant matte gold hardware.',
  'Approx. 10 cm tall (including clasp)',
  'Fine Cotton Yarn & Matte Gold Brass Clasp',
  '1–2 business days',
  '[{"name":"Blush & Ivory Duo","hex":"#F2D5D8"},{"name":"Sage & Cream Duo","hex":"#B7C4B1"}]'::jsonb,
  '["/images/prod-tulip-keychain.jpg","/images/cat-keychains.jpg"]'::jsonb,
  true, false, 25
),
(
  'berry-blossom-keychain',
  'Berry Blossom Keychain',
  'keychains',
  299,
  null,
  4.8,
  41,
  'Miniature crochet strawberry charm topped with a tiny white blossom.',
  'Softly stuffed and stitched with love, our Berry Blossom Keychain adds an adorable handmade touch to everyday keys, pouches, and zipper pulls.',
  'Approx. 7 cm tall (including clasp)',
  '100% Cotton Yarn & Polyfill',
  '1–2 business days',
  '[{"name":"Dusty Rose","hex":"#E59EA7"},{"name":"Soft Blush","hex":"#F2D5D8"}]'::jsonb,
  '["/images/prod-strawberry.jpg","/images/cat-keychains.jpg"]'::jsonb,
  false, true, 30
),
(
  'garden-charm-keychain-set',
  'Garden Charm Keychain Trio',
  'keychains',
  599,
  749,
  5.0,
  19,
  'Curated gift trio featuring a tulip, daisy, and sage heart charm.',
  'Wrapped in tissue and tied with sage ribbon, this sweet trio makes an unforgettable birthday, friendship, or return gift.',
  '6 cm – 10 cm each',
  'Fine Cotton Yarn & Matte Gold Hardware',
  '2–3 business days',
  '[{"name":"Pastel Mix","hex":"#F2D5D8"}]'::jsonb,
  '["/images/cat-keychains.jpg","/images/prod-tulip-keychain.jpg"]'::jsonb,
  false, false, 15
),
(
  'ruffled-cloud-scrunchie-set',
  'Ruffled Cloud Accessory Set',
  'crochet-accessories',
  549,
  649,
  4.9,
  37,
  'Soft ruffled hair scrunchies, bow clip, and scalloped cup coaster.',
  'Gentle on hair and lovely on your desk. Each piece in the Ruffled Cloud set is crocheted with breathable cotton yarn in our signature cream, blush, and sage hues.',
  'Standard scrunchie · 11 cm coaster',
  'Soft Mercerized Cotton Yarn',
  '2–3 business days',
  '[{"name":"Cream, Blush & Sage","hex":"#EDE4D8"}]'::jsonb,
  '["/images/cat-accessories.jpg","/images/cat-custom-orders.jpg"]'::jsonb,
  false, false, 18
),
(
  'scalloped-tea-coaster-set',
  'Scalloped Tea Coaster Set (4)',
  'crochet-accessories',
  499,
  null,
  4.9,
  27,
  'Set of four absorbent, lace-edged coasters for cozy coffee mornings.',
  'Protect your table with understated handmade charm. This set of four washable cotton coasters brings warmth to tea times, reading nooks, and housewarming gifts.',
  'Diameter 11 cm each',
  '100% Absorbent Cotton Yarn',
  '2–3 business days',
  '[{"name":"Neutral Palette","hex":"#E5D8C8"},{"name":"Blush & Sage","hex":"#F2D5D8"}]'::jsonb,
  '["/images/cat-accessories.jpg","/images/hero-crochet.jpg"]'::jsonb,
  false, true, 22
),
(
  'coquette-ribbon-bow-clips',
  'Coquette Ribbon Bow Clips (2)',
  'crochet-accessories',
  349,
  null,
  4.8,
  33,
  'Delicate hand-crocheted pastel pink and cream bow hair clips.',
  'Feather-light crochet ribbon bows attached securely to smooth alligator clips. Designed to hold neatly without tugging.',
  '10 cm × 8 cm each',
  'Fine Cotton Yarn & Silver/Gold Clip',
  '1–2 business days',
  '[{"name":"Blush & Cream","hex":"#F2D5D8"},{"name":"Sage & Cream","hex":"#B7C4B1"}]'::jsonb,
  '["/images/cat-accessories.jpg","/images/cat-crochet-bags.jpg"]'::jsonb,
  false, true, 28
),
(
  'bespoke-custom-crochet-order',
  'Custom Made-to-Order Creation',
  'custom-orders',
  1899,
  null,
  5.0,
  21,
  'Pick your colors, motifs, and sizing — crocheted just for you.',
  'Have a dream bag, matching best-friend set, or special gift palette in mind? Reserve your custom crochet slot and our maker will reach out within 24 hours with yarn swatches and design sketches. Final pricing may adjust slightly for complex pieces.',
  'Made to your custom specifications',
  'Your choice of 100% Cotton Yarn shades',
  '7–12 business days',
  '[{"name":"Custom Palette","hex":"#B7C4B1"},{"name":"Pastel Dream","hex":"#F2D5D8"},{"name":"Warm Neutrals","hex":"#EDE4D8"}]'::jsonb,
  '["/images/cat-custom-orders.jpg","/images/hero-crochet.jpg"]'::jsonb,
  false, false, 5
),
(
  'floral-vine-charger-cover',
  'Blossom Vine Charger Cover',
  'crochet-accessories',
  699,
  899,
  5.0,
  42,
  'Hand-crocheted leafy green vine cable protector with pink & white blossoms and matching pink adapter sleeve.',
  'Turn your everyday charger into the sweetest floral vine! Our special handmade Blossom Vine Charger Cover wraps snugly along your charging cable in bright leaf green yarn, adorned with delicate 3D pastel pink and cream flowers plus tiny leaves. Includes a cozy matching blush pink crochet adapter sleeve.',
  'Fits standard 1m USB-C / Lightning cables & 20W adapters',
  '100% Soft Combed Cotton Yarn',
  '2–4 business days',
  '[{"name":"Pink & White Blossoms","hex":"#F2D5D8"},{"name":"Cream Daisies","hex":"#FAF6F1"},{"name":"Sage & Blush","hex":"#B7C4B1"}]'::jsonb,
  '["/images/special-floral-charger.jpg","/images/cat-accessories.jpg"]'::jsonb,
  false, true, 14
),
(
  'pink-bow-belle-scrunchie',
  'Pink Bow Belle 🎀',
  'scrunchies',
  150,
  null,
  5.0,
  24,
  'Cream ruffled crochet scrunchie with dainty black trim and a cute pink bow.',
  'Meet Pink Bow Belle 🎀 — a plump cream ruffled crochet scrunchie finished with delicate black scalloped trim and a hand-tied pastel pink crochet bow. Super soft, stretchy, and gentle on hair.',
  'Approx. 10–11 cm outer diameter · Standard elastic fit',
  '100% Soft Acrylic & Cotton Blend Yarn',
  '1–2 business days',
  '[{"name":"Cream, Black & Pink Bow","hex":"#F4EFE4"}]'::jsonb,
  '["/images/scrunchie-cream-bow.jpg"]'::jsonb,
  false, true, 15
),
(
  'blueberry-cloud-scrunchie',
  'Blueberry Cloud',
  'scrunchies',
  150,
  null,
  4.9,
  18,
  'Dreamy dusty sky-blue center paired with fluffy cream cloud ruffles.',
  'Soft like a morning sky, Blueberry Cloud pairs a calming dusty blue crocheted core with plush cream puff ruffles. Holds hair comfortably without creasing or tugging.',
  'Approx. 10–11 cm outer diameter · Standard elastic fit',
  '100% Soft Acrylic & Cotton Blend Yarn',
  '1–2 business days',
  '[{"name":"Blue & Cream","hex":"#9CB7CA"}]'::jsonb,
  '["/images/scrunchie-blue-cream.jpg"]'::jsonb,
  false, true, 15
),
(
  'lavender-puff-scrunchie',
  'Lavender Puff',
  'scrunchies',
  150,
  null,
  4.9,
  21,
  'Pastel lavender and cream striped ruffled scrunchie made for dreamy buns.',
  'Airy, bouncy, and sweet, Lavender Puff alternates lilac and cream yarn loops with a delicate scalloped edge. Lightweight enough to wear on your wrist or in your hair all day.',
  'Approx. 10–11 cm outer diameter · Standard elastic fit',
  '100% Soft Acrylic & Cotton Blend Yarn',
  '1–2 business days',
  '[{"name":"Lavender & Cream","hex":"#B8A3D1"}]'::jsonb,
  '["/images/scrunchie-lavender-cream.jpg"]'::jsonb,
  false, true, 15
),
(
  'peachy-bloom-scrunchie',
  'Peachy Bloom',
  'scrunchies',
  120,
  null,
  4.8,
  16,
  'Warm peach, blush pink, and cream marbled crochet scrunchie.',
  'Hand-crocheted from soft variegated yarn in sunset peach, blush pink, and cream tones, every Peachy Bloom scrunchie has a one-of-a-kind petal swirl pattern.',
  'Approx. 10–11 cm outer diameter · Standard elastic fit',
  '100% Soft Acrylic & Cotton Blend Yarn',
  '1–2 business days',
  '[{"name":"Peach & Cream Swirl","hex":"#F2A488"}]'::jsonb,
  '["/images/scrunchie-peach-swirl.jpg"]'::jsonb,
  false, true, 18
),
(
  'rosy-mist-scrunchie',
  'Rosy Mist',
  'scrunchies',
  120,
  null,
  4.9,
  14,
  'Cozy pastel pink, soft grey, and cream puff-stitch crochet scrunchie.',
  'Subtle and sweet, Rosy Mist blends soft blush pink with misty neutral grey and cream yarn for a delicate everyday neutral that pairs effortlessly with sweaters and linen.',
  'Approx. 10–11 cm outer diameter · Standard elastic fit',
  '100% Soft Acrylic & Cotton Blend Yarn',
  '1–2 business days',
  '[{"name":"Pink & Soft Grey","hex":"#E7A3B2"}]'::jsonb,
  '["/images/scrunchie-pink-grey.jpg"]'::jsonb,
  false, true, 18
),
(
  'cherry-cocoa-scrunchie',
  'Cherry Cocoa',
  'scrunchies',
  120,
  null,
  4.9,
  19,
  'Rich deep cherry-maroon crochet scrunchie trimmed with warm butter cream.',
  'Cozy, classic, and timeless — Cherry Cocoa pairs deep wine-maroon ruffled stitches with a soft butter-cream core and scalloped border for a lovely vintage feel.',
  'Approx. 10–11 cm outer diameter · Standard elastic fit',
  '100% Soft Acrylic & Cotton Blend Yarn',
  '1–2 business days',
  '[{"name":"Maroon & Cream","hex":"#5B1822"}]'::jsonb,
  '["/images/scrunchie-maroon-cream.jpg"]'::jsonb,
  false, true, 18
),
(
  'mini-muse',
  'Mini Muse',
  'bags',
  200,
  null,
  5.0,
  28,
  'Adorable pearl-handle crochet mini bow pouch in 3 dreamy colorways.',
  'Meet Mini Muse — our dainty handmade crochet mini pouch finished with a lustrous pearl beaded strap and a sweet hand-tied ribbon bow on the flap. Perfectly sized for lip gloss, cards, AirPods, coins, or tiny daily essentials.',
  'Approx. 10 cm × 8 cm · Pearl beaded strap',
  '100% Soft Combed Cotton Yarn & Pearl Beads',
  '2–4 business days',
  '[{"name":"Blush Pink & White","hex":"#F29CA8","imageIndex":0},{"name":"Black & Lavender","hex":"#1E1C21","imageIndex":1},{"name":"Baby Blue & Pink","hex":"#9BBAD1","imageIndex":2}]'::jsonb,
  '["/images/mini-muse-pink.jpg","/images/mini-muse-black.jpg","/images/mini-muse-blue.jpg"]'::jsonb,
  false, true, 15
),
(
  'midnight-blue-pouch',
  'Midnight Blue Pouch',
  'pouches',
  350,
  null,
  5.0,
  22,
  'Dusty blue handmade drawstring pouch finished with twin cream crochet flowers.',
  'Calm, cozy, and super sweet — our Midnight Blue Pouch is hand-crocheted from soft blue cotton yarn and cinched with a braided cream drawstring tipped with two fluffy crochet daisy blossoms.',
  'Approx. 10 cm × 10 cm · Drawstring closure',
  '100% Soft Combed Cotton Yarn',
  '2–3 business days',
  '[{"name":"Blue & Cream Flower","hex":"#9BBAD1"}]'::jsonb,
  '["/images/pouch-midnight-blue.jpg"]'::jsonb,
  false, true, 15
),
(
  'bloomie-pouch',
  'Bloomie Pouch',
  'pouches',
  450,
  null,
  4.9,
  19,
  'Bright pink handmade daisy drawstring pouch with sunny yellow center.',
  'Add a pop of happy color to your everyday tote! The Bloomie Pouch features a crisp white-and-sunshine-yellow crochet daisy framed in vibrant pink yarn, complete with a smooth braided drawstring tie.',
  'Approx. 10 cm × 10 cm · Drawstring closure',
  '100% Soft Combed Cotton Yarn',
  '2–3 business days',
  '[{"name":"Pink Daisy Bloom","hex":"#F04A8A"}]'::jsonb,
  '["/images/pouch-bloomie.jpg"]'::jsonb,
  false, true, 15
),
(
  'strawberry-bloom',
  'Strawberry Bloom',
  'pouches',
  300,
  null,
  4.9,
  25,
  'Soft cream ruffled drawstring pouch featuring a sweet pastel pink heart.',
  'Stitched with extra sweetness, Strawberry Bloom pairs warm cream ruffled yarn with a plump pastel pink heart motif and matching pink drawstring cord.',
  'Approx. 10 cm × 10 cm · Drawstring closure',
  '100% Soft Combed Cotton Yarn',
  '2–3 business days',
  '[{"name":"Cream & Pink Heart","hex":"#F7BAC5"}]'::jsonb,
  '["/images/pouch-strawberry-bloom.jpg"]'::jsonb,
  false, true, 15
),
(
  'snuggle-bear-podcase',
  'Snuggle Bear Podcase',
  'airpods-case',
  200,
  null,
  5.0,
  20,
  'Cozy cream teddy bear hand-crocheted AirPods pouch with cute stitched face.',
  'Keep your earbuds safe and unbearably cute! Our Snuggle Bear Podcase is hand-crocheted from soft butter-cream cotton yarn with adorable bear ears, embroidered black eyes and snout, and a handy braided drawstring loop.',
  'Fits standard AirPods & compact wireless earbud cases',
  '100% Soft Combed Cotton Yarn',
  '1–3 business days',
  '[{"name":"Warm Cream Bear","hex":"#F3E5C8"}]'::jsonb,
  '["/images/podcase-snuggle-bear.jpg"]'::jsonb,
  false, true, 16
)
on conflict (slug) do nothing;
