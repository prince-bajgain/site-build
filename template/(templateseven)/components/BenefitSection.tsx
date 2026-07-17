"use client";

import React from "react";
import { useAppSelector } from "@/store/hooks";

export default function BenefitSection() {
    const benefits = useAppSelector((state) => state.websiteContent.benefits);

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    const hasBenefits = benefits && benefits.length > 0;

    const half = hasBenefits ? Math.ceil(benefits.length / 2) : 0;
    const leftCol = hasBenefits ? benefits.slice(0, half) : [];
    const rightCol = hasBenefits ? benefits.slice(half) : [];

    return (
        <section className="w-full bg-white py-16" style={fontStyle}>
            <div className="container mx-auto">

                <div className="flex flex-col text-center mb-14">
                    <div className="flex flex-col">
                        <span
                            className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
                            style={fontStyle}
                        >
                            Benefits
                        </span>
                        <h2
                            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-accent"
                            style={fontStyle}
                        >
                            What Makes Us Different
                        </h2>
                    </div>
                </div>

                {!hasBenefits ? (
                    <div className="text-center py-12 text-slate-400 text-sm uppercase tracking-widest" style={fontStyle}>
                        No benefits available yet.
                    </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-6 lg:gap-y-6 mx-auto items-stretch">
                    {benefits.map((benefit: any, idx: number) => (
                        <div
                            key={benefit.id ? `benefit-${benefit.id}` : `benefit-${idx}`}
                            className="relative bg-white rounded-xl p-8 border border-slate-100 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex flex-col justify-center min-h-[140px]"
                            style={fontStyle}
                        >
                            <div className="absolute -top-3.5 -left-3.5 z-10 w-9 h-9 rounded-lg bg-secondary text-white font-bold flex items-center justify-center text-sm shadow-[0_2px_8px_rgba(0,0,0,0.12)]">
                                {idx + 1}
                            </div>

                            <h3 className="text-xl font-semibold text-slate-800 mb-3" style={fontStyle}>
                                {benefit.name}
                            </h3>
                            <div
                                className="text-sm sm:text-base text-slate-500 font-light leading-relaxed [&_p]:mb-3 last:[&_p]:mb-0"
                                style={fontStyle}
                                dangerouslySetInnerHTML={{
                                    __html: benefit.description || "",
                                }}
                            />
                        </div>
                    ))}
                  </div>
                )}

            </div>
        </section>
    );
}
