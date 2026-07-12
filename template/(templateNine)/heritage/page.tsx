"use client";

import Image from "next/image";
import LeaderShipTeam from "./component/Leadershiip_Team";
import CoreValuesSection from "./component/Core_Values";
import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import AboutSection from "./../landing/component/AboutSection";

const Heritage = () => {
  const {data: banner} = useBanners();
  const { aboutData } = useAboutPageData();

  const aboutStats = [
    {
      value: `${aboutData?.team_member_counts || 0}`,
      label: "Team Members",
    },
    {
      value: `${aboutData?.year_of_establishment || 0}`,
      label: "Years of Establishment",
    },
    {
      value: `${aboutData?.happy_guests_count || 0}`,
      label: "Happy Guests",
    },
    {
      value: `${aboutData?.awards_count || 0}`,
      label: "Awards & Recognition",
    },
  ];

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 lg:h-135 overflow-hidden">
        {/* Background Image */}
        <Image
          src={getImageUrl(banner?.our_story_page) || "/public/hotel-image.jpg"}
          alt={aboutData?.banner_title || "About Us - Hotel Darbar"}
          unoptimized
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-accent/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
          <h1
            className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {aboutData?.banner_title || "About Us"}
          </h1>
        </div>
      </section>

      {/* ─── About Section ─── */}
      <AboutSection />

      {/* ─── Core Values ─── */}
      <CoreValuesSection />

      {/* ─── Leadership Team ─── */}
      <LeaderShipTeam />
    </div>
  );
};

export default Heritage;
