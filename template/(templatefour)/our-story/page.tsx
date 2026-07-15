"use client"

import Image from "next/image";
import { Inter } from "next/font/google";
import CoreValuesHimalaya from "./component/Core_value";
import LeaderShipTeamHimalya from "./component/LeaderShip_Team";
import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { AboutSection } from "../landing/component/AboutSection";

const inter = Inter({ subsets: ["latin"] });

export default function AboutContent() {
  const { data: banner } = useBanners();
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
        label: "Happy Guests",
        value: safeAbout.happy_guests_count ?? 0,
      },
      {
        label: "Awards",
        value: safeAbout.awards_count ?? 0,
      },
    ]
    : [];

  return (
    <div>

      {/* Hero Banner */}
      <section className="relative h-95 md:h-107.5 lg:h-122.5 overflow-hidden">
        {banner?.our_story_page && (
          <Image
            src={getImageUrl(banner.our_story_page)}
            alt={safeAbout?.banner_title || ""}
            unoptimized
            fill
            priority
            className="object-cover object-center"
          />
        )}

        <div className="absolute inset-0 bg-black/38 z-10" />
        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-background md:text-4xl lg:text-5xl">
            {safeAbout?.banner_title || "About Us"}
          </h1>
        </div>
      </section>

      {/* ─── About Story Section ─── */}
      <AboutSection />

      {/* Additional Sections */}
      <CoreValuesHimalaya />
      <LeaderShipTeamHimalya />
    </div>
  );
}
