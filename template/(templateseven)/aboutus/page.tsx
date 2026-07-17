"use client";

import React from "react";
import PageHeroSection from "../components/PageHeroSection";
import AboutSection from "../components/AboutSection";

const AboutUsPage = () => {
  return (
    <>
      <PageHeroSection title="About Us" align="center" bannerKey="our_story_page" />
      <AboutSection />
    </>
  );
};

export default AboutUsPage;
