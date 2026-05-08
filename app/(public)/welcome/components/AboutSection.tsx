import Image from "next/image";

const AboutSection = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-1 lg:px-2">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 md:gap-20">

          {/* ─── Text Section ─── */}
          <div className="flex-1 max-w-[380px]">
            {/* Label */}
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C9960C] mb-5">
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
            <div className="relative w-full md:w-[520px] h-[300px] md:h-[380px] lg:h-[420px] overflow-hidden">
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
  );
};

export default AboutSection;