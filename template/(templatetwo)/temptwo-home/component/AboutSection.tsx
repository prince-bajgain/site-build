import Image from 'next/image'
import React from 'react'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ["latin"] })

const stats = [
    { value: "20+", label: "Team Members" },
    { value: "2026", label: "Years of Establishment" },
    { value: "400+", label: "Happy Guests" },
    { value: "50+", label: "Awards & Recognition" },
];


const AboutSection = () => {
    return (
        <div>
            <section className="max-w-7xl mx-auto  py-16">
                <div className="grid grid-cols-1 gap-10">

                    <div>
                        {/* Label */}
                        <p className="text-[13px] font-bold tracking-[0.22em] uppercase text-[#594F46] mb-3 ">
                            About Us
                        </p>

                        {/* Heading */}
                        <h2
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-3xl md:text-7xl font-light text-[#463F37] mb-6 leading-tight "
                        >
                            Our Story
                        </h2>

                        {/* Body */}
                        <div className="space-y-4 text-[16px] text-[#6F6357] leading-[1.9] mb-10 max-w-7xl ">
                            <p className={` ${inter.className} text-[15px] text-[#6F6357] leading-relaxed max-w-7xl `}>
                                Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has been a beacon of
                                sophistication since 1892. Our grand architecture, impeccable service, and attention
                                to every detail create an unforgettable experience.
                            </p>
                            <p className={` ${inter.className} text-[15px] text-[#6F6357] leading-relaxed max-w-7xl `}>
                                From our Michelin-starred restaurant to our world-class spa, every moment at The
                                Royal is designed to exceed your expectations. We&apos;ve hosted royalty, dignitaries,
                                and discerning travelers from around the globe.
                            </p>
                        </div>

                        {/* Interior Image */}
                        <div className="relative w-full overflow-hidden  " style={{ height: "420px" }}>
                            <Image
                                src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1000&q=80"
                                alt="Hotel Interior"
                                fill
                                className="object-cover object-center"
                                sizes="(max-width: 1024px) 100vw, 70vw"
                            />
                        </div>
                    </div>
                </div>

            </section>
        </div>
    )
}

export default AboutSection