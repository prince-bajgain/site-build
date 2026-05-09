import Image from 'next/image';

const AboutContent = () => {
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
          <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-7xl" style={{ fontFamily: "'Cormorant Garamond', serif" }}>

            Contact Us
          </h1>
        </div>
      </section>
    </div>
  );
};

export default AboutContent;
