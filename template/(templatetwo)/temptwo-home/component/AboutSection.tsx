// import Image from 'next/image'
// import React from 'react'
// import { Inter } from 'next/font/google'

// const inter = Inter({ subsets: ["latin"] })


// const AboutSection = () => {
//     return (
//         <div>
//             <section className="max-w-7xl mx-auto  py-16">
//                 <div className="grid grid-cols-1 gap-10">

//                     <div>
//                         {/* Label */}
//                         <p className="text-[13px] font-bold tracking-[0.22em] uppercase text-[#594F46] mb-3 ">
//                             About Us
//                         </p>

//                         {/* Heading */}
//                         <h2
//                             style={{ fontFamily: "'Cormorant Garamond', serif" }}
//                             className="text-3xl md:text-7xl font-light text-[#463F37] mb-6 leading-tight "
//                         >
//                             Our Story
//                         </h2>

//                         {/* Body */}
//                         <div className="space-y-4 text-[16px] text-[#6F6357] leading-[1.9] mb-10 max-w-7xl ">
//                             <p className={` ${inter.className} text-[15px] text-[#6F6357] leading-relaxed max-w-7xl `}>
//                                 Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has been a beacon of
//                                 sophistication since 1892. Our grand architecture, impeccable service, and attention
//                                 to every detail create an unforgettable experience.
//                             </p>
//                             <p className={` ${inter.className} text-[15px] text-[#6F6357] leading-relaxed max-w-7xl `}>
//                                 From our Michelin-starred restaurant to our world-class spa, every moment at The
//                                 Royal is designed to exceed your expectations. We&apos;ve hosted royalty, dignitaries,
//                                 and discerning travelers from around the globe.
//                             </p>
//                         </div>

//                         {/* Interior Image */}
//                         <div className="relative w-full overflow-hidden  " style={{ height: "420px" }}>
//                             <Image
//                                 src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80"
//                                 alt="Hotel Interior"
//                                 fill
//                                 className="object-cover object-center"
//                                 sizes="(max-width: 1024px) 100vw, 70vw"
//                             />
//                         </div>
//                     </div>
//                 </div>

//             </section>
//         </div>
//     )
// }

// export default AboutSection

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
