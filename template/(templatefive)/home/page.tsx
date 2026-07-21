import HeroSection from "./components/Hero-section";
import OurStorySection from "./components/Our-story";
import AwardsSection from "./components/Awards-section";
import RoomsCarouselSection from "./components/Rooms-carousel";
import FacilitiesSection from "./components/Facilities-section";
import BenefitsSection from "./components/Benefits-section";
import TeamCarouselSection from "./components/Teams-carousel";


export default function TempFiveHomePage() {
  return (
    <main>
      <HeroSection />
      <OurStorySection />
      <FacilitiesSection />
      <RoomsCarouselSection />
      <AwardsSection />
      <TeamCarouselSection
        eyebrow="Guests Review"
        heading="What Our Guests Say"
      />
      <BenefitsSection
        eyebrow="Benefits"
        heading="What makes us different"
      />
    </main>
  );
}
