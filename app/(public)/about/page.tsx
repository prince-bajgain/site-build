"use client";

import HeadingStyle from "@/components/(public)/Layout/headingStyle";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";

import CoreValues from "./_component/CoreValues";
import LeaderShipTeam from "./_component/LeaderShip-Team";

import { useAboutUs } from "@/hooks/public/about";

const AboutContent = () => {
  const { data: aboutus, isLoading } = useAboutUs();


  return (
    <div>
      {/* Hero Banner */}
      <PageBanner
        image={aboutus?.banner_img || "/public/about-banner.png"}
        title={aboutus?.banner_title || "About Us"}
        name=""
      />

      {/* About Section */}
      <section className="bg-white mb-6">
        <Container>
          {/* Heading */}
          <div className="text-start mt-10">
            <HeadingStyle
              title={aboutus?.title1 || "About Us"}
              style="text-lg text-[#C9960C] text-start mb-3"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-20">
            {/* Text Section */}
            <div className="flex-1">
              <h3
                className="text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C] after:mt-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {aboutus?.title2 || "Our Story"}
              </h3>

              <p className="text-[#15395B] leading-relaxed mt-3">
                Nestled in the heart of London&apos;s Mayfair, The Royal Hotel
                has been a beacon of sophistication since 1892. Our grand
                architecture, impeccable service, and attention to every detail
                create an unforgettable experience.
                <br />
                <br />
                From our Michelin-starred restaurant to our world-class spa,
                every moment at The Royal is designed to exceed your
                expectations. We&apos;ve hosted royalty, dignitaries, and
                discerning travelers from around the globe.
              </p>
            </div>

            {/* Image Section */}
            <div>
              <Image
                src={aboutus?.section_img || "/public/about-banner.png"}
                alt="about-image"
                width={500}
                height={500}
                className="h-44 md:h-54 lg:h-66 w-44 md:w-96 lg:w-96 object-cover"
                priority
              />
            </div>
          </div>
        </Container>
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
                  {aboutus?.year_of_establishment || 0}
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
                  {aboutus?.team_member_counts || 0}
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
                  {aboutus?.happy_guests_count || 0}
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
                  {aboutus?.awards_count || 0}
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

      <CoreValues />
      <LeaderShipTeam />
    </div>
  );
};

export default AboutContent;