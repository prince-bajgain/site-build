"use client";

import Image from "next/image";
import { Inter } from "next/font/google";
import CoreValuesHimalaya from "./core_value/page";
import LeaderShipTeamHimalya from "./LeaderShip_Team/page";
import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";

const inter = Inter({ subsets: ["latin"] });

export default function AboutUsPage() {
  const { aboutData } = useAboutPageData();
  const safeAbout = aboutData ?? null;

  const stats = safeAbout
    ? [
      {
        label: "Team Members",
        value: safeAbout.team_member_counts ?? 0,
      },
      {
        label: "Year of Establishment",
        value: safeAbout.year_of_establishment ?? "-",
      },
      {
        label: "Awards",
        value: safeAbout.awards_count ?? 0,
      },
      {
        label: "Awards",
        value: safeAbout.awards_count ?? 0,
      },
    ]
    : [];

  return (
    <main className="bg-himalyan-2 min-h-screen">

      {/* ─── Hero Banner ─── */}
      <section className="relative w-full h-80 md:h-125 overflow-hidden">
        <Image
          src={aboutData?.banner_img || "/public/hotel-image.jpg"}
          alt={aboutData?.banner_title || "About Us - Hotel Darbar"}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/45" />

        <div className="absolute inset-0 flex items-center px-8 lg:px-16 pt-40">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-himalyan-2 text-4xl md:text-7xl font-semibold tracking-wide"
          >
            About Us
          </h1>
        </div>
      </section>

      {/* ─── Main Content ─── */}
      <section className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 gap-10">

          <div>
            {/* Label */}
            <p className="text-[13px] font-bold tracking-[0.22em] uppercase text-[#594F46] mb-3">
              About
            </p>

            {/* Heading */}
            <h2
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-3xl md:text-7xl font-light text-[#463F37] mb-6 leading-tight"
            >
              {safeAbout?.title1}
            </h2>

            {/* Body */}
            <div className="space-y-4 text-[16px] text-[#6F6357] leading-[1.9] mb-10 max-w-7xl">
              <p
                className={`${inter.className} text-[15px] text-[#6F6357] leading-relaxed max-w-7xl`}
              >
                {safeAbout?.title2}
              </p>
            </div>

            {/* Image */}
            <div
              className="relative w-full overflow-hidden"
              style={{ height: "420px" }}
            >
              {safeAbout?.section_img ? (
                <Image
                  src={safeAbout.section_img}
                  alt="Hotel Interior"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                />
              ) : null}
            </div>
          </div>
        </div>

        {/* ─── STATS GRID ─── */}
        <div className="border mt-10 border-neutral-200 grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-neutral-200">

          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center py-10 px-6 text-center"
            >
              <p
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl md:text-5xl font-light text-[#1A1A2E] mb-3 leading-none"
              >
                {stat.value}
              </p>

              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-[#6F6357]">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </section>

      <CoreValuesHimalaya />
      <LeaderShipTeamHimalya />
    </main>
  );
}