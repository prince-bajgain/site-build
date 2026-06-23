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

const AboutContent = () => {
  const { data: banner } = useBanners();
  const { aboutUs } = useTemplateAbout();
  const { data } = useHomePageData();

  const sub_title = data?.data?.header_and_hero?.sub_title;


  return (
    <div>
      {/* Hero Banner */}
      <PageBanner
        image={banner?.our_story_page || "/public/about-banner.png"}
        title={aboutUs?.banner_title || "About Us"}
        name="AboutUsTitle"
      />

      {/* About Section */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-1 lg:px-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">

            {/* ─── Text Section ─── */}
            <div className="flex-1">
              {/* Label */}
              <p className="text-sm md:text-[13px] font-bold tracking-[0.2em] uppercase text-primary mb-2">
                About Us
              </p>

              {/* Heading + underline */}
              <h2
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl md:text-5xl font-light text-foreground mb-3 leading-tight"
              >
                Our Story
              </h2>
              <span className="block w-16 h-0.5 bg-primary mb-8" />
              <p className="text-foreground/80 leading-[1.9] text-sm md:text-[15px] mt-5" dangerouslySetInnerHTML={{
                __html: aboutUs?.title1 || "",
              }}>
                {/* {aboutUs?.title1} */}
              </p>
            </div>

            {/* ─── Image Section ─── */}
            <div className="shrink-0 w-full md:w-auto">
              <div className="relative w-full md:w-140 h-75 md:h-95 lg:h-100 overflow-hidden">
                <Image
                  src={
                    getImageUrl(aboutUs?.section_img)
                  }
                  alt={aboutUs?.banner_title || "The Royal Hotel — Interior"}
                  fill
                  unoptimized
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-foreground py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">

            {/* Years */}
            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-primary"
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

            {/* Team Members */}
            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-primary"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  dangerouslySetInnerHTML={{
                    __html: aboutUs?.team_member_counts || "",
                  }}>
                  {/* {aboutUs?.team_member_counts || 0} */}
                </h4>

                <span className="text-2xl md:text-3xl text-primary font-bold">
                  +
                </span>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Team Members
              </p>
            </div>

            {/* Happy Guests */}
            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-primary"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  dangerouslySetInnerHTML={{
                    __html: aboutUs?.happy_guests_count || "",
                  }}>
                  {/* {aboutUs?.happy_guests_count || 0} */}
                </h4>

                <span className="text-2xl md:text-3xl text-primary font-bold">
                  +
                </span>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Happy Guests
              </p>
            </div>

            {/* Awards */}
            <div className="flex flex-col items-center text-center">
              <div className="flex justify-center items-baseline gap-1 min-h-17.5">
                <h4
                  className="text-4xl md:text-5xl font-bold text-primary"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                  dangerouslySetInnerHTML={{
                    __html: aboutUs?.awards_count || "",
                  }}>
                  {/* {aboutUs?.awards_count || 0} */}
                </h4>

                <span className="text-2xl md:text-3xl text-primary font-bold">
                  +
                </span>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Awards
              </p>
            </div>
          </div>
        </Container>
      </section>
      <CoreValues />
      <LeaderShipTeam />
    </div>
  );
};

export default AboutContent;