"use client";

import Image from "next/image";
import { useMemo } from "react";
import Container from "@/components/ui/container";
import PageBanner from "@/components/(public)/PageBanner";
import { useTemplateAbout } from "@/hooks/public/use-template-about";

const AboutContent = () => {
  const { aboutUs } = useTemplateAbout();

  const aboutStats = useMemo(() => {
    return [
      {
        number: "50", // exact number
        label: "Team Members",
        suffix: "+",
      },
      {
        number: "2015", // exact year
        label: "Years of Establishment",
        suffix: "",
      },
      {
        number: "1200",
        label: "Happy Guests",
        suffix: "+",
      },
      {
        number: "15",
        label: "Awards & Recognition",
        suffix: "+",
      },
    ];
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <PageBanner
        image={aboutUs?.banner_img || "/public/about-banner.png"}
        title={aboutUs?.banner_title || "About Us"}
        name=""
      />

      {/* About Section */}
       <section className="bg-white py-16 md:py-24">
         <div className="max-w-7xl mx-auto px-1 lg:px-2">
           <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">
     
               {/* ─── Text Section ─── */}
               <div className="flex-1">
                 {/* Label */}
                 <p className="text-sm md:text-[13px] font-bold tracking-[0.2em] uppercase text-[#C9960C] mb-2">
                   About Us
                 </p>
     
                 {/* Heading + underline */}
                 <h2
                   style={{ fontFamily: "'Cormorant Garamond', serif" }}
                   className="text-4xl md:text-5xl font-light text-[#0D2137] mb-3 leading-tight"
                 >
                   Our Story
                 </h2>
                 <span className="block w-16 h-[2px] bg-[#C9960C] mb-8" />
     
                 {/* Body */}
                 <p className="text-[#15395B] leading-[1.9] text-sm md:text-[15px]">
                   Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has been a beacon of
                   sophistication since 1892. Our grand architecture, impeccable service, and attention
                   to every detail create an unforgettable experience.
                 </p>
                 <p className="text-[#15395B] leading-[1.9] text-sm md:text-[15px] mt-5">
                   From our Michelin-starred restaurant to our world-class spa, every moment at The
                   Royal is designed to exceed your expectations. We&apos;ve hosted royalty, dignitaries,
                   and discerning travelers from around the globe.
                 </p>
               </div>
     
               {/* ─── Image Section ─── */}
               <div className="shrink-0 w-full md:w-auto">
                 <div className="relative w-full md:w-[560px] h-[300px] md:h-[380px] lg:h-[400px] overflow-hidden">
                   <Image
                     src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=900&q=80"
                     alt="The Royal Hotel — Interior"
                     fill
                     className="object-cover object-center"
                     priority
                   />
                 </div>
               </div>
     
             </div>
           </div>
         </section>

      {/* Statistics Section */}
      <section className="bg-primary-12 py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {/* Years */}
            <div className="text-center">
              <div className="flex justify-center items-baseline gap-1">
                <h4
                  className="text-4xl md:text-5xl font-bold text-[#C9960C]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {aboutUs?.year_of_establishment || 0}
                </h4>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Year of Establishment
              </p>
            </div>

            {/* Team Members */}
            <div className="text-center">
              <div className="flex justify-center items-baseline gap-1">
                <h4
                  className="text-4xl md:text-5xl font-bold text-[#C9960C]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {aboutUs?.team_member_counts || 0}
                </h4>

                <span className="text-2xl md:text-3xl text-[#C9960C] font-bold">
                  +
                </span>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Team Members
              </p>
            </div>

            {/* Happy Guests */}
            <div className="text-center">
              <div className="flex justify-center items-baseline gap-1">
                <h4
                  className="text-4xl md:text-5xl font-bold text-[#C9960C]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {aboutUs?.happy_guests_count || 0}
                </h4>

                <span className="text-2xl md:text-3xl text-[#C9960C] font-bold">
                  +
                </span>
              </div>

              <p className="text-neutral-5 text-sm md:text-base mt-2">
                Happy Guests
              </p>
            </div>

            {/* Awards */}
            <div className="text-center">
              <div className="flex justify-center items-baseline gap-1">
                <h4
                  className="text-4xl md:text-5xl font-bold text-[#C9960C]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {aboutUs?.awards_count || 0}
                </h4>

                <span className="text-2xl md:text-3xl text-[#C9960C] font-bold">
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
    </div>
  );
};

export default AboutContent;