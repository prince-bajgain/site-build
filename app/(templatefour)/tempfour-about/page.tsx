"use client";

import Image from "next/image";

import CoreValues from "./component/Core_value";
import LeaderShipTeam from "./component/LeaderShip_Team";
import ContactSection from "../tempfour-home/component/ContactSection";

const stats = [
  {
    value: "20+",
    label: "Team Members",
  },
  {
    value: "2026",
    label: "Years of Establishment",
  },
  {
    value: "400+",
    label: "Happy Guests",
  },
  {
    value: "50+",
    label: "Awards & Recognition",
  },
];


const AboutContent = () => {
  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[380px] md:h-[430px] lg:h-[490px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/goa_baech.jpg"
          alt="About Us — Easy Stay Hotel"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/35 z-10" />

        {/* Heading */}
        <div className="absolute inset-0 z-20 flex flex-col items-start justify-center px-6 lg:px-16">
          <h1 className="font-gill-sans text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            About Us
          </h1>
        </div>
      </section>

      {/* ─── About Story Section ─── */}
      <section className="bg-[#F6EEE7] py-16 md:py-20 lg:py-24 px-6 lg:px-16">
    <div className="mx-auto max-w-7xl">
            <div className="mb-12 grid grid-cols-1 gap-10 lg:mb-16 lg:grid-cols-2 lg:gap-24">
              <div className="flex flex-col justify-start">
                <p
                 className="mb-4 text-xs font-semibold font-georgia uppercase tracking-[0.2em] text-[#D4680A] font-georgia">
                  About Us
                </p>
                <h2
                  // style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-[42px] md:text-[52px] font-light leading-[1.1] text-[#1A1A1A] font-gill-sans "
                >
                  Our Story
                </h2>
              </div>
    
              {/* Right — Body Text */}
              <div className="flex flex-col justify-center space-y-6 text-[17px] leading-[1.85] text-neutral-9">
                <p>
                  Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has
                  been a beacon of sophistication since 1892. Our grand
                  architecture, impeccable service, and attention to every detail
                  create an unforgettable experience.
                </p>
                <p>
                  From our Michelin-starred restaurant to our world-class spa,
                  every moment at The Royal is designed to exceed your
                  expectations. We&apos;ve hosted royalty, dignitaries, and discerning
                  travelers from around the globe.
                </p>
              </div>
            </div>
    
            {/* Full-width Image */}
            <div className="relative w-full h-[260px] md:h-[360px] lg:h-[460px] overflow-hidden rounded-xl">
              <Image
                src="/goa_baech.jpg"
                alt="Easy Stay Hotel — interior"
                fill
                priority
                className="object-cover object-center"
              />
            </div>
    
          

          {/* Stats */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-14 lg:grid-cols-4 lg:pt-16">
            {stats.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center text-center"
              >
                <h3 className="mb-3 text-[36px] font-semibold font-gill-sans text-[#D4680A] md:text-[42px]">
                  {item.value}
                </h3>

                <p className="max-w-[170px] text-[11px] uppercase tracking-[0.15em] text-neutral-600 md:text-xs font-gill-sans">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <CoreValues />
      <LeaderShipTeam />
      <ContactSection />
    </div>
  );
};

export default AboutContent;