"use client";

import { useCommonFacilitiesPageData } from "@/hooks/public/useCommonFaclitiesPageData";
import { getImageUrl } from "@/utils/getImageUrl";
import PageHeroSection from "../components/PageHeroSection";
import Image from "next/image";

export default function FacilitiesPage() {
    const { facilities = [], status } = useCommonFacilitiesPageData();
    const isLoading = status === "loading";

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    return (
        <>
            <PageHeroSection title="Facilities" align="center" bannerKey="facilities_page" />

            <section className="w-full bg-white py-16" style={fontStyle}>
                <div className="container mx-auto space-y-15">
                    {isLoading ? (
                        <div className="space-y-16 animate-pulse">
                            {/* Card 1: Normal */}
                            <div className="relative flex flex-col lg:flex-row items-center lg:items-stretch">
                                <div className="relative w-full lg:w-[600px] h-[350px] lg:h-[420px] shrink-0 bg-slate-200 rounded-md" />
                                <div className="relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 z-10 w-[89%] lg:w-[600px] min-h-[300px] bg-slate-100 rounded-md p-8 flex flex-col justify-center gap-4 -mt-16 lg:mt-0 mx-auto lg:mx-0 border border-slate-200 shadow-sm">
                                    <div className="h-8 bg-slate-200 rounded w-1/2" />
                                    <div className="space-y-2 pt-2">
                                        <div className="h-4 bg-slate-200 rounded w-5/6" />
                                        <div className="h-4 bg-slate-200 rounded w-4/5" />
                                        <div className="h-4 bg-slate-200 rounded w-2/3" />
                                    </div>
                                </div>
                            </div>
                            {/* Card 2: Reverse */}
                            <div className="relative flex flex-col lg:flex-row-reverse items-center lg:items-stretch">
                                <div className="relative w-full lg:w-[600px] h-[350px] lg:h-[420px] shrink-0 bg-slate-200 rounded-md" />
                                <div className="relative lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 z-10 w-[89%] lg:w-[600px] min-h-[300px] bg-slate-100 rounded-md p-8 flex flex-col justify-center gap-4 -mt-16 lg:mt-0 mx-auto lg:mx-0 border border-slate-200 shadow-sm">
                                    <div className="h-8 bg-slate-200 rounded w-1/2" />
                                    <div className="space-y-2 pt-2">
                                        <div className="h-4 bg-slate-200 rounded w-5/6" />
                                        <div className="h-4 bg-slate-200 rounded w-4/5" />
                                        <div className="h-4 bg-slate-200 rounded w-2/3" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        facilities.map((item: any, index: number) => {
                        const isReverse = index % 2 !== 0;

                        return (
                            <div
                                key={item.id ?? index}
                                className={`relative flex flex-col ${isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
                                    } items-center lg:items-stretch`}
                            >
                                <div className="relative w-full lg:w-187.5 h-82.5 sm:h-100 lg:h-106.5 shrink-0 z-0 px-2 pb-2 lg:px-0 lg:pb-0">
                                    <div
                                        className={`absolute inset-y-0 inset-x-2 translate-y-2 rounded-md bg-secondary -z-10 ${isReverse
                                            ? "translate-x-2"
                                            : "-translate-x-2"
                                            }`}
                                    />

                                    <div
                                        className={`relative w-full h-full rounded-md overflow-hidden shadow-lg border border-background/50 bg-white ${isReverse ? "-left-2" : "left-2"
                                            }`}
                                    >
                                        <Image
                                            src={getImageUrl(item.image)}
                                            alt={item.name}
                                            fill
                                            className="object-cover"
                                            priority
                                            unoptimized
                                        />
                                    </div>
                                </div>

                                <div
                                    className={`relative lg:absolute top-1/2 lg:-translate-y-1/2 z-10 w-[89%] lg:w-187.5 bg-secondary text-white rounded-md p-8 flex flex-col justify-center gap-4 -mt-16 lg:mt-0 mx-auto ${isReverse
                                        ? "lg:left-0"
                                        : "lg:right-0"
                                        }`}
                                    style={fontStyle}
                                >
                                    <h2
                                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight"
                                        style={fontStyle}
                                    >
                                        {item.name}
                                    </h2>

                                    {item.description && (
                                        <div
                                            className="space-y-4 text-sm sm:text-base text-white/90 font-light leading-relaxed [&_p]:mb-4 last:[&_p]:mb-0"
                                            dangerouslySetInnerHTML={{
                                                __html: item.description,
                                            }}
                                            style={fontStyle}
                                        />
                                    )}
                                </div>
                            </div>
                        );
                    })
                    )}
                </div>
            </section>
        </>
    );
}