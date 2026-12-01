import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { CollectionsCarouselSection } from "./CollectionsCarouselSection";
import { FeaturedCollectionSection } from "./FeaturedCollectionSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { ClientsSection } from "./ClientsSection";
import { HomeContactSection } from "./HomeContactSection";
import { DepthGauge } from "../../components/shared/DepthGauge";

export function HomePage() {
  return (
    // .home-page scopes the depth-gauge clearance styles to this page
    <div className="home-page">
      <DepthGauge maxDepth={40} />
      <HeroSection />
      <AboutSection />
      <CollectionsCarouselSection />
      <FeaturedCollectionSection />
      <TestimonialsSection />
      <ClientsSection />
      <HomeContactSection />
    </div>
  );
}
