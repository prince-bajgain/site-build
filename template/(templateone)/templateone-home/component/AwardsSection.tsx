"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

// interface AwardsProps {
//     title: string;
//     description: string;
// }

// const awards: AwardsProps[] = [
//     {
//         title: "Best Luxury Hotel",
//         description: "World Travel Awards",
//     },
//     {
//         title: "Two Michelin Stars",
//         description: "Michelin Guide",
//     },
//     {
//         title: "Five Star Rating",
//         description: "Forbes Travel Guide",
//     },
//     {
//         title: "Hotel of the Year",
//         description: "Condè Nast Traveler",
//     },
// ];

export default function AwardsSection() {

    const awards_and_recognition = useAppSelector(
        (state) => state.websiteContent.awards_and_recognition,
    );

    return (
        <section className="w-full bg-foreground/5 py-20 lg:py-24  text-center">
            <div className="max-w-7xl mx-auto px-1 lg:px-2">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-12">
                    <p className="text-[14px] font-bold tracking-[0.22em] uppercase text-primary mb-5">
                        Awards
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-[#0D2137] mb-4 leading-tight"
                    >
                        Awards & Recognition
                    </h2>
                    <span className="block w-16 h-0.5 bg-primary" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {awards_and_recognition?.slice(0, 4)?.map((award: any) => (
                        <div
                            key={award.id}
                            className="flex flex-col items-center text-center border border-background/50 bg-background rounded-sm p-8 lg:p-12 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                            {/* Award Icon */}
                            <div className="relative flex items-center justify-center shadow-sm">
                                <Image
                                    src={getImageUrl(award.image)}
                                    alt={award.title}
                                    width={308}
                                    height={28}
                                    className="object-cover transition-transform duration-300 hover:scale-110"
                                />
                            </div>

                            <h3
                                className="text-lg md:text-xl font-bold text-primary mb-3"
                                style={{ fontFamily: "var(--font-cormorant)" }}
                                dangerouslySetInnerHTML={{
                                    __html: award.title || "",
                                }}>
                                {/* {award.title} */}
                            </h3>

                            <p className="text-sm md:text-[15px] text-primary/80 leading-relaxed" dangerouslySetInnerHTML={{
                                __html: award.description || "",
                            }}>
                                {/* {award.description} */}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}