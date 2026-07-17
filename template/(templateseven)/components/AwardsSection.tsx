"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

export default function AwardsSection() {
    const { awards_and_recognition, status } = useAppSelector((state) => state.websiteContent);

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    if (status === "loading") {
        return (
            <section className="w-full py-16 animate-pulse">
                <div className="container mx-auto">
                    <div className="flex flex-col text-center mb-14">
                        <div className="flex flex-col items-center">
                            <div className="h-4 bg-slate-200 rounded w-20 mb-3" />
                            <div className="h-8 bg-slate-200 rounded w-56" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div
                                key={i}
                                className="bg-white shadow rounded-2xl flex flex-col items-center justify-center py-8 px-4 text-center border border-slate-100"
                            >
                                <div className="w-[60px] h-[60px] bg-slate-200 rounded-full mb-6 shrink-0" />
                                <div className="h-5 bg-slate-200 rounded w-2/3 mb-2" />
                                <div className="h-4 bg-slate-100 rounded w-5/6" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }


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