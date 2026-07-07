"use client"

import Image from "next/image";
import HeroSection from "@/components/template-five/Hero-section";
import BenefitsSection from "@/components/template-five/Benefits-section";
import TeamCarouselSection from "@/components/template-five/Teams-carousel";
import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import GuestCarouselSection from "@/components/template-five/Guest-carousel";


export default function AboutUS() {
  const {data: banner} = useBanners();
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
        label: "Happy Guests",
        value: safeAbout.happy_guests_count ?? 0,
      },
    ]
    : [];

  return (
    <>
      <HeroSection title={aboutData?.banner_title || "About Us"} />

      <section className="w-full container mx-auto  py-12 sm:py-20 lg:py-20">
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-base tracking-[0.25em] uppercase text-accent/50 font-medium mb-3">
            About Us
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-accent tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Our Story
          </h2>
        </div>

        <div className="relative w-full h-85 sm:h-105 lg:h-130 mb-10 overflow-hidden">
          <Image
            src={getImageUrl(banner?.our_story_page) || ""}
            fill
            alt={aboutData?.banner_title || "Maison Sereno interior"}
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-primary/30" />
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-sm sm:text-base text-accent/50 leading-relaxed text-center"
          dangerouslySetInnerHTML={{
            __html: aboutData?.title1 || "",
          }}>
            {/* {aboutData?.title1} */}
          </p>
        </div>
      </section>

      <section className="w-full py-2 md:py-8">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4">
          {stats.map(({ value, label },index) => (
            <div key={index} className="flex flex-col gap-3 py-10">
              <span className="leading-none text-4xl tracking-tight text-accent"
                dangerouslySetInnerHTML={{
                  __html: value|| "",
                }}>
                {/* {value} */}
              </span>

              <span className="font-inter text-xs font-normal uppercase tracking-[0.14em]"
              dangerouslySetInnerHTML={{
            __html: label || "",
          }}>
                {/* {label} */}
              </span>
            </div>
          ))}
        </div>
      </section>

      <BenefitsSection
        eyebrow="WHAT WE BELIEVE"
        heading="Our Core Values"
      />
      <GuestCarouselSection
        eyebrow="OUR PEOPLE"
        heading="Leadership Team"
      />
    </>
  );
}

