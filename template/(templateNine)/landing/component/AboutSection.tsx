
import Image from 'next/image'

 export default function AboutSection(){
  return (
    <main className="bg-neutral-2 min-h-screen py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen max-w-7xl mx-auto">
        <div className="relative lg:sticky lg:top-0 lg:h-auto overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80"
            alt="Hotel Darbar — Our Story"
            fill
            priority
            className="object-cover object-center"
            sizes="50vw"
          />
        </div>

        <div className="flex flex-col justify-center px-15 py-20">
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
            <Image src="/line(2).png" alt="line" width={280} height={24} />
          </div>

          <div className="space-y-6 mt-4 text-[16px] leading-[1.9]  text-neutral-9 text-center lg:text-left">
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Nestled in the heart of London's Mayfair, The Royal Hotel has been a beacon of sophistication since 1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable experience.

            </p>

            <p style={{ fontFamily: "'Cormorant Garamond', serif" }}>

              From our Michelin-starred restaurant to our world-class spa, every moment at The Royal is designed to exceed your expectations. We've hosted royalty, dignitaries, and discerning travelers from around the globe.
            </p>
          </div>

        </div>
      </div>
    </main>
  )
}
