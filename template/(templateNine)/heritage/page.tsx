"use client";

import Image from "next/image";
import LeaderShipTeam from "./component/Leadershiip_Team";
import CoreValuesSection from "./component/Core_Values";
import { useAboutPageData } from "@/hooks/public/useCommonAboutPageData";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";

const Heritage = () => {
  const {data: banner} = useBanners();
  const { aboutData } = useAboutPageData();
  
  console.log("Image from backend:",banner?.our_story_page);
  console.log("Image about us data",aboutData)
  
  console.log(getImageUrl(banner?.our_story_page));
  console.log("About us image Url",getImageUrl(aboutData?.section_img));
  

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
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
          <h1
            className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {aboutData?.banner_title || "About Us"}
          </h1>
        </div>
      </section>

      {/* ─── About Section ─── */}
      <main className="bg-neutral-2 min-h-screen py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen max-w-7xl mx-auto">
          <div className="relative lg:sticky lg:top-0 lg:h-screen overflow-hidden">
            <Image
              src={getImageUrl(aboutData?.section_img) || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80"}
              alt={aboutData?.banner_title || "Hotel Darbar — Our Story"}
              fill
              unoptimized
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
              Our Story
            </h1>

            {/* Decorative red SVG underline */}
            <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
              <Image src="/line(2).png" alt="line" unoptimized width={280} height={24} />
            </div>

            <div className="space-y-6 mt-4 text-[15px] leading-[1.9]  text-neutral-600 text-center lg:text-left">
              <p style={{ fontFamily: "'Cormorant Garamond', serif" }}
                dangerouslySetInnerHTML={{
                  __html: aboutData?.title1 || "",
                }}>
                {/* {aboutData?.title1} */}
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
