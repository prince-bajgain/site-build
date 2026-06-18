"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function AwardsSection() {
    const awards_and_recognition = useAppSelector(
        (state) => state.websiteContent.awards_and_recognition,
    );

    return (
        <section className="w-full py-16">
            <div className="container mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col text-center mb-14">
                    <span
                        className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase mb-3"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        Awards
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-[#0d0d0d]"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        Awards &amp; Recognition
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {awards_and_recognition && awards_and_recognition.length > 0 ? (
                        awards_and_recognition.slice(0, 8).map((award: any, i) => (
                            <div
                                key={award.id || award.title || i}
                                className="border border-zinc-200 bg-background flex flex-col py-10 px-6 transition-colors"
                            >
                                <Image
                                    src={getImageUrl(award.image)}
                                    alt={award.title || "Award"}
                                    width={60}
                                    height={60}
                                    className="mb-6"
                                />

                                <p className="text-lg font-semibold text-[#0d0d0d] mb-1">
                                    {award.title}
                                </p>

                                <div
                                    className="text-base text-zinc-600 font-semibold text-justify"
                                    dangerouslySetInnerHTML={{
                                        __html: award.description || "",
                                    }}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-lg text-gray-700 text-center font-light tracking-wide py-10">
                            No Awards and Recognition Available
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}