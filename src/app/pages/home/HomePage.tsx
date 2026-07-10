import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { CollectionsCarouselSection } from "./CollectionsCarouselSection";
import { FeaturedCollectionSection } from "./FeaturedCollectionSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ClientsSection } from "./ClientsSection";
import { HomeContactSection } from "./HomeContactSection";
import {DepthGauge} from "@/app/components/shared/DepthGauge.tsx";

export function HomePage() {
  return (
    <>
        <DepthGauge maxDepth={40} />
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
