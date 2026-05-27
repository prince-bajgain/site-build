"use client";

import Image from "next/image";
import { useTemplateAbout } from "@/hooks/public/use-template-about";
import LeaderShipTeam from "./component/Leadershiip_Team";
import CoreValuesSection from "./component/Core_Values";

type AboutPageProps = {
  domain?: string;
};

const defaultStory =
  "Nestled in the heart of London's Mayfair, The Royal Hotel has been a beacon of sophistication since 1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable experience.";

const defaultStoryTwo =
  "From our Michelin-starred restaurant to our world-class spa, every moment at The Royal is designed to exceed your expectations. We've hosted royalty, dignitaries, and discerning travelers from around the globe.";

const Heritage = ({ domain }: AboutPageProps) => {
  const { aboutUs } = useTemplateAbout(domain);

  const aboutStats = [
    {
      value: `${aboutUs?.team_member_counts || 0}`,
      label: "Team Members",
    },
    {
      value: `${aboutUs?.year_of_establishment || 0}`,
      label: "Years of Establishment",
    },
    {
      value: `${aboutUs?.happy_guests_count || 0}`,
      label: "Happy Guests",
    },
    {
      value: `${aboutUs?.awards_count || 0}`,
      label: "Awards & Recognition",
    },
  ];

  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-107.5 lg:h-135 overflow-hidden">
        {/* Background Image */}
        <Image
          src={aboutUs?.banner_img || "/public/hotel-image.jpg"}
          alt={aboutUs?.banner_title || "About Us - Hotel Darbar"}
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
          <h1
            className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {aboutUs?.banner_title || "About Us"}
          </h1>
        </div>
      </section>

      {/* ─── About Section ─── */}
      <main className="bg-neutral-2 min-h-screen py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen max-w-7xl mx-auto">
          <div className="relative lg:sticky lg:top-0 lg:h-screen overflow-hidden">
            <Image
              src={aboutUs?.section_img || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80"}
              alt={aboutUs?.banner_title || "Hotel Darbar — Our Story"}
              fill
              priority
              className="object-cover object-center"
              sizes="50vw"
            />
          </div>

          <div className="flex flex-col justify-center px-8 py-20">
            <p
              className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              About Us
            </p>

            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl md:text-6xl font-light text-neutral-11 mb-0 leading-tight flex items-center justify-center"
            >
              {aboutUs?.title1 || "Our Story"}
            </h1>

            {/* Decorative red SVG underline */}
            <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
              <Image src="/line(2).png" alt="line" width={280} height={24} />
            </div>

            <div className="space-y-6 mt-4 text-[15px] leading-[1.9]  text-neutral-600 text-center lg:text-left">
              <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {aboutUs?.title1 || defaultStory}
              </p>

              <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {aboutUs?.title2 || defaultStoryTwo}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10 text-center text-neutral-700">
              {aboutStats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-neutral-200 bg-white/70 px-4 py-6">
                  <div
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-4xl font-light text-neutral-11"
                  >
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.15em] text-neutral-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* ─── Core Values ─── */}
      <CoreValuesSection />

      {/* ─── Leadership Team ─── */}
      <LeaderShipTeam />
    </div>
  );
};

export default Heritage;
