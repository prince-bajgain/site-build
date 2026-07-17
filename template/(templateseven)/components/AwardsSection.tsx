"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

export default function AwardsSection() {

    const { awards_and_recognition } = useAppSelector((state) => state.websiteContent);

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    return (
        <section className="w-full py-16">
            <div className="container mx-auto">
                <div className="flex flex-col text-center mb-14">
                    <div className="flex flex-col">
                        <span
                            className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
                            style={fontStyle}
                        >
                            Awards
                        </span>
                        <h2
                            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-accent"
                            style={fontStyle}
                        >
                            Awards and Recognition
                        </h2>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {awards_and_recognition.map((award: any, index: number) => (
                        <div
                            key={award.id ? `award-${award.id}` : `award-${index}-${award.title}`}
                            className="bg-background shadow rounded-2xl flex flex-col items-center justify-center py-6 px-4 text-center">
                            {award.image ? (
                                <div 
                                    style={{
                                        maskImage: `url(${getImageUrl(award.image)})`,
                                        WebkitMaskImage: `url(${getImageUrl(award.image)})`,
                                        maskSize: "contain",
                                        WebkitMaskSize: "contain",
                                        maskRepeat: "no-repeat",
                                        WebkitMaskRepeat: "no-repeat",
                                        maskPosition: "center",
                                        WebkitMaskPosition: "center",
                                    }}
                                    className="w-[60px] h-[60px] bg-secondary mb-6 shrink-0"
                                />
                            ) : (
                                <div className="w-[60px] h-[60px] bg-secondary/10 rounded-full flex items-center justify-center mb-6 shrink-0" />
                            )}

                            <h3 className="text-xl text-accent font-medium capitalize mb-2" style={fontStyle}>
                                {award.title}
                            </h3>
                            <p className="text-base text-accent capitalize font-light" style={fontStyle}>
                                {award.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}