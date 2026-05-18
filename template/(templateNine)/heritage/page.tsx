"use client";

import Image from "next/image";
import LeaderShipTeam from "./component/Leadershiip_Team";
import CoreValuesSection from "./component/Core_Values";

// const stats = [
//   { value: "130+", label: "Years of Excellence" },
//   { value: "500+", label: "Luxury Rooms" },
//   { value: "50+", label: "Spa Treatments" },
// ];

const Heritage = () => {
  return (
    <div>
      {/* ─── Hero Section ─── */}
      <section className="relative h-[430px] md:h-[430px] lg:h-[540px] overflow-hidden">
        {/* Background Image */}
        <Image
          src="/public/hotel-image.jpg"
          alt="About Us - Hotel Darbar"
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
            About Us
          </h1>
        </div>
      </section>

      {/* ─── About Section ─── */}
      <main className="bg-neutral-2 min-h-screen py-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen max-w-7xl mx-auto">
          
          
          <div className="relative lg:sticky lg:top-0 lg:h-screen overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80"
              alt="Hotel Darbar — Our Story"
              fill
              priority
              className="object-cover object-center"
              sizes="50vw"
            />
          </div>

        
          <div className="flex flex-col justify-center px-8 py-20">
            
           
            <p className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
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
                <Image src="/line(2).png" alt="line" width={280} height={24} />
            </div>

            <div className="space-y-6 mt-4 text-[15px] leading-[1.9]  text-neutral-600 text-center lg:text-left">
              <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Nestled in the heart of London&apos;s Mayfair, The Royal Hotel
                has been a beacon of sophistication since 1892. Our grand
                architecture, impeccable service, and attention to every detail
                create an unforgettable experience.
              </p>

              <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                From our Michelin-starred restaurant to our world-class spa,
                every moment at The Royal is designed to exceed your
                expectations. We&apos;ve hosted royalty, dignitaries, and
                discerning travelers from around the globe.
              </p>
            </div>

 
            {/* <div className="grid grid-cols-3 gap-6 mt-14 pt-10 border-t border-neutral-100">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center lg:text-left"
                >
                  <p
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-3xl font-light text-light-4 mb-1"
                  >
                    {stat.value}
                  </p>

                  <p className="text-xs text-neutral-500 tracking-wide leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div> */}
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