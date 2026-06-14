"use client"
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { Inter } from "next/font/google";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] })

interface AwardsProps {
    title: string;
    description: string;
}

const awards: AwardsProps[] = [
    {
        title: "Best Luxury Hotel",
        description: "World Travel Awards",
    },
    {
        title: "Two Michelin Stars",
        description: "Michelin Guide",
    },
    {
        title: "Five Star Rating",
        description: "Forbes Travel Guide",
    },
    {
        title: "Hotel of the Year",
        description: "Condè Nast Traveler",
    },
];

export default function AwardsSection() {
    const awards_and_recognition = useAppSelector(
        (state) => state.websiteContent.awards_and_recognition,
    );

    return (
        <section className="w-full bg-foreground py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-1 lg:px-2">

                {/* Header */}
                <div className="flex flex-col items-start text-start mb-14">
                    <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-background mb-3 ">
                        Awards
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-background mb-4 leading-tight"
                    >
                        Awards & Recognition
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 ">
                    {awards_and_recognition?.slice(0,3).map((award: any) => (
                        <div
                            key={award.id}
                            className="flex flex-col items-center justify-center border border-background/10 bg-background/5 rounded-sm  mb-8 p-8 lg:p-12 gap-none"
                        >
                            <Image
                                src={getImageUrl(award.image)}
                                alt={award.title}
                                width={60}
                                height={60}
                                className="mb-4 object-contain transition-transform duration-300"
                            />

                            <h3 className="text-md md:text-lg font-bold text-background mb-0" style={{ fontFamily: 'var(--font-cormorant)' }}>
                                {award.title}
                            </h3>
                            <p className={`${inter.className} text-md md:text-[15px]  text-background `}>
                                {award.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}

