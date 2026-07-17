"use client";

import React from "react";
import PageHeroSection from "../components/PageHeroSection";
import AboutSection from "../components/AboutSection";
import OurValueSection from "./component/OurValueSection"
import LeaderSection from "./component/LeaderSection";

const AboutUsPage = () => {
  return (
    <>
      <PageHeroSection title="About Us" align="center" bannerKey="our_story_page" />
      <AboutSection />
      <OurValueSection />
      <LeaderSection />
    </>
  );
};

export default AboutUsPage;
