import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { CollectionsCarouselSection } from "./CollectionsCarouselSection";
import { FeaturedCollectionSection } from "./FeaturedCollectionSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ClientsSection } from "./ClientsSection";
import { HomeContactSection } from "./HomeContactSection";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CollectionsCarouselSection />
      <FeaturedCollectionSection />
      <TestimonialsSection />
      <ClientsSection />
      <HomeContactSection />
    </>
  );
}
