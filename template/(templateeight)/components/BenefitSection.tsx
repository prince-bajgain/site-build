"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function BenefitSection() {
    const benefits = useAppSelector(
        (state) => state.websiteContent.benefits,
    );

    return (
        <section className="w-full py-16">
            <div className="container mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col text-center mb-14">
                    <span
                        className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase mb-3"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        Benefits
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-[#0d0d0d]"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        WHAT MAKE’S US DIFFERENT
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {benefits && benefits.length > 0 ? (
                        benefits.slice(0, 8).map((benefit: any, i) => (
                            <div
                                key={benefit.id || benefit.name || i}
                                className="bg-background flex flex-col-2 py-14 gap-6 px-6 transition-colors"
                            >
                                <h1 className="text-7xl font-bold text-[#D5D7DA]">{i + 1}</h1>
                                <div className="flex flex-col">
                                    <p className="text-xl font-semibold text-black mb-4">
                                        {benefit.name}
                                    </p>
                                    <div
                                        className="text-base text-zinc-600 font-semibold text-justify"
                                        dangerouslySetInnerHTML={{
                                            __html: benefit.description || "",
                                        }}
                                    />
                                </div>

                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-lg text-gray-700 text-center font-light tracking-wide py-10">
                            No Benefits Available
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}