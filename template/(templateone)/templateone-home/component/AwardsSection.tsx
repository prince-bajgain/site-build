"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

export default function AwardsSection() {
    const awards_and_recognition = useAppSelector(
        (state) => state.websiteContent.awards_and_recognition,
    );

    return (
        <section className="w-full bg-foreground py-16 lg:py-20 text-center">
            <div className="container mx-auto">
                <div className="flex flex-col items-center text-center mb-12">
                    <p className="text-[14px] font-bold tracking-[0.22em] uppercase text-secondary">
                        Awards
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-primary leading-tight"
                    >
                        Awards & Recognition
                    </h2>
                    <span className="block w-16 h-0.5 bg-secondary" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {awards_and_recognition?.slice(0, 4)?.map((award: any) => (
                        <div
                            key={award.id}
                            className="flex flex-col items-center text-center border border-secondary/20 bg-foreground p-10 md:p-12 hover-none"
                        >
                            <div className="relative flex items-center justify-center mb-8 w-full">
                                <Image
                                    src={getImageUrl(award.image)}
                                    alt={award.title}
                                    width={308}
                                    height={28}
                                    className="object-cover max-w-full h-auto"
                                />
                            </div>

                            <h3
                                className="text-lg md:text-xl font-bold text-secondary mb-1 w-full"
                                style={{ fontFamily: "var(--font-cormorant)" }}
                                dangerouslySetInnerHTML={{
                                    __html: award.title || "",
                                }}
                            />

                            <p 
                                className="text-sm md:text-[15px] text-secondary leading-relaxed text-justify w-full"
                                dangerouslySetInnerHTML={{
                                    __html: award.description || "",
                                }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}