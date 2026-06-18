"use client";

import React from "react";
import PageHeroSection from "../components/PageHeroSection";
import AboutSection from "../components/AboutSection";
import OurValue from "./component/OurValue";

const AboutUsPage = () => {
  return (
    <>
      <PageHeroSection title="About Us" bannerKey="our_story_page" />
      <AboutSection />
      <OurValue />
    </>
  );
};

export default AboutUsPage;
