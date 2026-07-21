"use client";

import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

function AwardCardSkeleton() {
    return (
        <div className="bg-background flex flex-col py-10 px-6 animate-pulse">
            <div className="w-[60px] h-[60px] rounded bg-accent/10 mb-6" />
            <div className="h-6 w-2/3 rounded bg-accent/10 mb-4" />
            <div className="flex flex-col gap-2">
                <div className="h-4 w-full rounded bg-accent/10" />
                <div className="h-4 w-full rounded bg-accent/10" />
                <div className="h-4 w-4/5 rounded bg-accent/10" />
            </div>
        </div>
    );
}

export default function AwardsSection() {
    const awards_and_recognition = useAppSelector(
        (state) => state.websiteContent.awards_and_recognition,
    );

    const isLoading = useAppSelector(
        (state) => state.websiteContent.status === "loading",
    );

    return (
        <section className="w-full py-16">
            <div className="container mx-auto px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col text-center mb-14">
                    <span
                        className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        Awards
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-accent"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        Awards &amp; Recognition
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoading ? (
                        Array.from({ length: 6 }).map((_, i) => (
                            <AwardCardSkeleton key={i} />
                        ))
                    ) : awards_and_recognition && awards_and_recognition.length > 0 ? (
                        awards_and_recognition.slice(0, 8).map((award: any, i) => (
                            <div
                                key={award.id || award.title || i}
                                className="bg-background flex flex-col py-10 px-6 transition-colors"
                            >
                                <Image
                                    src={getImageUrl(award.image)}
                                    alt={award.title || "Award"}
                                    width={60}
                                    height={60}
                                    className="mb-6"
                                />

                                <p className="text-xl font-semibold text-accent mb-4">
                                    {award.title}
                                </p>

                                <div
                                    className="text-base text-accent/70 font-semibold text-justify"
                                    dangerouslySetInnerHTML={{
                                        __html: award.description || "",
                                    }}
                                />
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-lg text-accent/50 text-center font-light tracking-wide py-10">
                            No Awards and Recognition Available
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}