"use client"

import Image from "next/image";
import HeroSection from "@/components/template-five/Hero-section";
import BenefitsSection from "@/components/template-five/Benefits-section";
import TeamCarouselSection from "@/components/template-five/Teams-carousel";
import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";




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

      <section className="w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-20 lg:py-20">
        <div className="flex flex-col items-center text-center mb-10">
          <p className="text-base tracking-[0.25em] uppercase text-gray-400 font-medium mb-3">
            About Us
          </p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 tracking-tight"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            Our Story
          </h2>
        </div>

        <div className="relative w-full h-85 sm:h-105 lg:h-130 mb-10 overflow-hidden">
          <Image
            src={getImageUrl(banner?.our_story_page) || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1800&auto=format&fit=crop&q=80"}
            fill
            alt={aboutData?.banner_title || "Maison Sereno interior"}
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="flex flex-col gap-5">
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed text-center"
          dangerouslySetInnerHTML={{
            __html: aboutData?.title1 || "",
          }}>
            {/* {aboutData?.title1} */}
          </p>
        </div>
      </section>

      <section className="w-full bg-[#f5f5f3] px-8 py-2 md:py-8 md:px-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 md:grid-cols-4">
          {stats.map(({ value, label },index) => (
            <div key={index} className="flex flex-col gap-3 px-8 py-10">
              <span className="leading-none text-xl tracking-tight text-[#1a1a1a]"
                dangerouslySetInnerHTML={{
                  __html: value || "",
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
        benefits={[]}
      />
      <TeamCarouselSection
        eyebrow="OUR PEOPLE"
        heading="Leadership Team"
        reviews={[]}
      />
    </>
  );
}

