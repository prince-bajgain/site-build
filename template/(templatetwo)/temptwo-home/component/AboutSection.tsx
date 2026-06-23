"use client"

import Image from 'next/image'
import { Inter } from 'next/font/google'
import { useAppSelector } from '@/store/hooks'
import { getImageUrl } from '@/utils/getImageUrl'

const inter = Inter({ subsets: ["latin"] })


const AboutSection = () => {
    const { about_us } = useAppSelector((state) => state.websiteContent);
    
    return (
        <div>
            <section className="max-w-7xl mx-auto  py-16">
                <div className="grid grid-cols-1 gap-10">

                    <div>
                        {/* Label */}
                        <p className="text-[13px] font-bold tracking-[0.22em] uppercase text-background mb-3 ">
                            {about_us?.banner_title}
                        </p>

                        {/* Heading */}
                        <h2
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-3xl md:text-7xl font-light text-background mb-6 leading-tight "
                        >
                           Our Story
                        </h2>

                        {/* Body */}
                        <div className="space-y-4 text-[16px] text-background/60 leading-[1.9] mb-10 max-w-7xl ">
                            <p className={` ${inter.className} text-[15px] text-background/60 leading-relaxed max-w-7xl `}
                             dangerouslySetInnerHTML={{
                                 __html: about_us?.title1 || "",
                             }}
                             >
                             {/* {about_us?.title1} */}
                            </p>
                        </div>

                        {/* Interior Image */}
                        <div className="relative w-full overflow-hidden  " style={{ height: "420px" }}>
                            <Image
                                src={getImageUrl(about_us?.section_img ?? "")}
                                alt="Hotel Interior"
                                fill
                                unoptimized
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
