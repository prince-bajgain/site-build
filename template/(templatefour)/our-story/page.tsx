"use client"

import Image from "next/image";
import { Inter } from "next/font/google";
import CoreValuesHimalaya from "./component/Core_value";
import LeaderShipTeamHimalya from "./component/LeaderShip_Team";
import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";

const inter = Inter({ subsets: ["latin"] });


const defaultStory =
  "Nestled in the heart of London's Mayfair, The Royal Hotel has been a beacon of sophistication since 1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable experience.";

const defaultStoryTwo =
  "From our Michelin-starred restaurant to our world-class spa, every moment at The Royal is designed to exceed your expectations. We've hosted royalty, dignitaries, and discerning travelers from around the globe.";

export default function AboutContent() {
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
      {/* Hero Banner */}
      <section className="relative h-95 md:h-107.5 lg:h-122.5 overflow-hidden">
        <Image
          src={aboutData?.banner_img || "/goa_baech.jpg"}
          alt={aboutData?.banner_title || "About Us — Easy Stay Hotel"}
          unoptimized
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-foreground/45" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
            {aboutData?.banner_title || "About Us"}
          </h1>
        </div>
      </section>

      {/* ─── About Story Section ─── */}
      <section className="bg-background py-16 md:py-20 lg:py-24 px-6 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-24">
            <div className="flex flex-col justify-start">
              <p className="mb-4 text-xs font-semibold font-georgia uppercase tracking-[0.2em] text-primary font-georgia">
                About Us
              </p>
              <h2 className="text-[42px] md:text-[52px] font-light leading-[1.1] text-foreground font-gill-sans">
                {aboutData?.title1 || "Our Story"}
              </h2>
            </div>

            {/* Right — Body Text */}
            <div className="flex flex-col justify-center space-y-6 text-[17px] leading-[1.85] text-neutral-9">
              <p className={inter.className}>
                {aboutData?.title2}
              </p>
            </div>
          </div>

          {/* Full-width Image */}
          <div className="relative w-full h-65 md:h-90 lg:h-115 overflow-hidden rounded-xl">
            <Image
              src={aboutData?.section_img || "/goa_baech.jpg"}
              alt={aboutData?.title2 || "Easy Stay Hotel — interior"}
              fill
              unoptimized
              priority
              className="object-cover object-center"
            />
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 lg:grid-cols-4 lg:pt-16">
            {aboutStats.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center text-center"
              >
                <h3 className="mb-3 text-[36px] font-semibold font-gill-sans text-primary md:text-[42px]">
                  {item.value}
                </h3>

                <p className="max-w-42.5 text-[11px] uppercase tracking-[0.15em] text-foreground/60 md:text-xs font-gill-sans">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <CoreValuesHimalaya />
      <LeaderShipTeamHimalya />
    </div>
  );
}
