import { HeroSection } from "@/components/sections/hero-section";
import { NewArrivalsSection } from "@/components/sections/new-arrivals-section";
import { CategorySection } from "@/components/sections/category-section";
import { FeaturedCollectionSection } from "@/components/sections/featured-collection-section";
import { BestSellersSection } from "@/components/sections/best-sellers-section";
import { BrandStorySection } from "@/components/sections/brand-story-section";
import { EditorialSection } from "@/components/sections/editorial-section";
import { NewsletterSection } from "@/components/sections/newsletter-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <NewArrivalsSection />
      <CategorySection />
      <FeaturedCollectionSection />
      <BestSellersSection />
      <BrandStorySection />
      <EditorialSection />
      <NewsletterSection />
    </>
  );
}
