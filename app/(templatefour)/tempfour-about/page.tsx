"use client";

import CoreValues from "@/app/(public)/about/_component/CoreValues";
import LeaderShipTeam from "@/app/(public)/about/_component/LeaderShip-Team";
import { stats } from "@/app/(public)/about/types/type";
import HeadingStyle from "@/components/template-four/layout/HeadingStyle";
import Navbar from "@/components/template-four/layout/Navbar";
import Container from "@/components/ui/container";
import Image from "next/image";

const AboutContent = () => {
  return (
    <div>
      {/* ─── Hero Section with Transparent Navbar overlaid ─── */}
      <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/public/about-banner.png"
          alt="About Us — Easy Stay Hotel"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Transparent Navbar — sits on top of the image */}
        <div className="relative z-20">
          <Navbar transparent />
        </div>

        {/* "About Us" Heading centered in hero */}
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-end pb-12 px-6 lg:px-16">
          <h1
            className="text-white text-5xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg font-gill-sans"
          >
            About Us
          </h1>
        </div>
      </section>

      {/* ─── Our Story Section ─── */}
      <section className="bg-white py-14 md:py-20">
        <Container>
          {/* Heading */}
          <div className="text-start mb-6">
            <HeadingStyle
              title="About Us"
              style="text-lg text-[#D4680A] text-start mb-3"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-20">
            {/* Text Section */}
            <div className="flex-1">
              <h2
                className="text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#D4680A] after:mt-2 font-gill-sans"
              >
                Our Story
              </h2>

              <p className="text-[#15395B] leading-relaxed mt-5">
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
                src="/public/about-banner.png"
                alt="About Easy Stay Hotel"
                width={420}
                height={560}
                className="h-52 md:h-72 lg:h-80 w-52 md:w-96 lg:w-[420px] object-cover rounded-sm"
                priority
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ─── Statistics Section ─── */}
      <section className="bg-primary-12 py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center items-baseline gap-1">
                  <h3
                    className="text-4xl md:text-5xl font-bold text-[#D4680A] font-gill-sans"
                  >
                    {stat.number}
                  </h3>
                  {stat.suffix && (
                    <span className="text-2xl md:text-3xl text-[#D4680A] font-bold">
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <p className="text-neutral-5 text-sm md:text-base mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CoreValues />
      <LeaderShipTeam />
    </div>
  );
};

export default AboutContent;