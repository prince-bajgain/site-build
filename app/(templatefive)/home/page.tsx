"use client";

import HeroSection from "./components/Hero-section";
import OurStorySection from "./components/Our-story";
import AwardsSection from "./components/Awards-section";
import BenefitsSection from "./components/Benefits-section";
import RoomsCarouselSection from "./components/Rooms-carousel";
import ContactSection from "./components/Get-in-touch-section";
import FacilitiesSection from "./components/Facilities-section";
import GuestsCarouselSection from "./components/Guests-carousel";

export default function TempFiveHomePage() {
  return (
    <main>
      <HeroSection />
      <OurStorySection />
      <FacilitiesSection />
      <RoomsCarouselSection />
      <AwardsSection />
      <GuestsCarouselSection />
      <BenefitsSection />
      <ContactSection />
    </main>
  );
}
