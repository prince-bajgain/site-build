"use client";
import Image from "next/image";
import Container from "@/components/ui/container";
import PageBanner from "@/components/(public)/PageBanner";
import { useTemplateAbout } from "@/hooks/public/use-template-about";
import LeaderShipTeam from "./component/LeaderShip_Team";
import CoreValues from "./component/CoreValues";
import { useHomePageData } from "@/hooks/public/home";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { useEffect } from "react";
import AboutSection from "../templateone-home/component/AboutSection";

const AboutContent = () => {
  const { data: banner } = useBanners();
  const { aboutUs } = useTemplateAbout();
  const { data } = useHomePageData();

  const sub_title = data?.data?.header_and_hero?.sub_title;


  return (
    <div>
      <PageBanner
        image={banner?.our_story_page || "/public/about-banner.png"}
        title={aboutUs?.banner_title || "About Us"}
        name="AboutUsTitle"
      />

      <AboutSection />

      <section className="bg-primary py-16 md:py-20">
        <div className="container max-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">

            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-secondary"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  dangerouslySetInnerHTML={{
                    __html: aboutUs?.year_of_establishment || "",
                  }}>
                  {/* {aboutUs?.year_of_establishment || 0} */}
                </h4>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Year of Establishment
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-secondary"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  dangerouslySetInnerHTML={{
                    __html: aboutUs?.team_member_counts || "",
                  }}>
                  {/* {aboutUs?.team_member_counts || 0} */}
                </h4>

              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Team Members
              </p>
            </div>

            {/* Happy Guests */}
            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-secondary"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  dangerouslySetInnerHTML={{
                    __html: aboutUs?.happy_guests_count || "",
                  }}>
                  {/* {aboutUs?.happy_guests_count || 0} */}
                </h4>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Happy Guests
              </p>
            </div>

            {/* Awards */}
            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-secondary"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  dangerouslySetInnerHTML={{
                    __html: aboutUs?.awards_count || "",
                  }}>
                  {/* {aboutUs?.awards_count || 0} */}
                </h4>

                <span className="text-2xl md:text-3xl text-secondary font-bold">
                  +
                </span>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Awards
              </p>
            </div>
          </div>
        </div>
      </section>
      <CoreValues />
      <LeaderShipTeam />
    </div>
  );
};

export default AboutContent;