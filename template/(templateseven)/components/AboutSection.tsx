"use client";

import React from "react";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

export default function AboutSection() {
    const { about_us, status } = useAppSelector((state) => state.websiteContent);

    const bannerTitle = about_us?.banner_title || "ABOUT US";
    const mainTitle = about_us?.title1 || "";
    const mainImageUrl = getImageUrl(about_us?.section_img);

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    if (status === "loading") {
        return (
            <section className="w-full bg-white py-16 animate-pulse" style={fontStyle}>
                <div className="container mx-auto">
                    <div className="relative w-full flex flex-col lg:flex-row items-center lg:items-stretch justify-start">
                        {/* Image skeleton */}
                        <div className="relative w-full lg:w-[600px] h-[350px] lg:h-[420px] shrink-0 bg-slate-200 rounded-md" />
                        
                        {/* Text box skeleton */}
                        <div className="relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 z-10 w-[89%] lg:w-[600px] min-h-[300px] bg-slate-100 rounded-md p-8 flex flex-col justify-center gap-4 -mt-16 lg:mt-0 mx-auto lg:mx-0 border border-slate-200 shadow-sm">
                            <div className="h-4 bg-slate-200 rounded w-1/4" />
                            <div className="h-8 bg-slate-200 rounded w-1/2" />
                            <div className="space-y-2 pt-2">
                                <div className="h-4 bg-slate-200 rounded w-5/6" />
                                <div className="h-4 bg-slate-200 rounded w-4/5" />
                                <div className="h-4 bg-slate-200 rounded w-3/4" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        );
    }


    return (
        <section className="w-full bg-white py-16" style={fontStyle}>
            <div className="container mx-auto">
                <div className="relative w-full flex flex-col lg:flex-row items-center lg:items-stretch justify-start">

                    <div className="relative w-full lg:w-187.5 h-82.5 sm:h-100 lg:h-106.5 shrink-0 z-0 px-2 pb-2 lg:px-0 lg:pb-0">
                        <div className="absolute inset-y-0 inset-x-2 -translate-x-2 translate-y-2 rounded-md bg-secondary -z-10" />

                        <div className="relative w-full h-full left-2 rounded-md overflow-hidden shadow-lg border border-background/50 bg-white">
                            {mainImageUrl ? (
                                <Image
                                    src={mainImageUrl}
                                    alt="Our Story"
                                    fill
                                    className="object-cover"
                                    priority
                                    unoptimized
                                />
                            ) : (
                                <div className="w-full h-full bg-slate-200" />
                            )}
                        </div>
                    </div>
                    <div
                        className="relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 z-10 w-[89%] lg:w-187.5 min-h-85 bg-secondary text-white rounded-md p-8 flex flex-col justify-center gap-4 -mt-16 lg:mt-0 mx-auto lg:mx-0"
                        style={fontStyle}
                    >
                        <span className="text-xs font-bold uppercase tracking-widest text-white" style={fontStyle}>
                            {bannerTitle}
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-white" style={fontStyle}>
                            Our Story
                        </h2>
                        <div className="space-y-4 text-sm sm:text-base text-white/90 font-light leading-relaxed [&_p]:mb-4 last:[&_p]:mb-0" style={fontStyle}>
                            {mainTitle && (
                                <div
                                    dangerouslySetInnerHTML={{ __html: mainTitle }}
                                    style={fontStyle}
                                />
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
