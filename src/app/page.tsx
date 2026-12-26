import { HeroSection } from "@/components/home/HeroSection";
import { CategorySection } from "@/components/home/CategorySection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { AboutSection } from "@/components/home/AboutSection";
import { SpecialOfferSection } from "@/components/home/SpecialOfferSection";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { InstagramSection } from "@/components/home/InstagramSection";
import { fetchAllProducts } from "@/lib/supabase/queries";

export default async function HomePage() {
  const allProducts = await fetchAllProducts();
  const featuredProducts = allProducts.filter((p) => p.isFeatured);

  return (
    <>
      <HeroSection />
      <CategorySection />
      <FeaturedProducts products={featuredProducts.length ? featuredProducts : allProducts.slice(0, 6)} />
      <AboutSection />
      <SpecialOfferSection />
      <ReviewsSection />
      <InstagramSection />
    </>
  );
}
