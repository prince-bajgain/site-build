"use client";

import React from "react";
import Image from "next/image";
import { useTeams } from "@/hooks/public/about";
import { getImageUrl } from "@/utils/getImageUrl";

export default function LeaderSection() {
    const { data: teams = [], isLoading } = useTeams();

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    return (
        <section className="w-full py-16" style={fontStyle}>
            <div className="container mx-auto">

                <div className="text-center mb-12 sm:mb-16" style={fontStyle}>
                    <span
                        className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3 block"
                        style={fontStyle}
                    >
                        Our People
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-slate-900"
                        style={fontStyle}
                    >
                        Leadership Team
                    </h2>
                </div>

                {isLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-14 mb-10 mx-auto">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="relative w-full aspect-[4/4]">
                                <div className="absolute inset-0 -translate-x-2 translate-y-2 rounded-[24px] bg-secondary/15 -z-10" />
                                <div className="w-full h-full rounded-[24px] bg-zinc-200/60 animate-pulse" />
                                <div className="absolute -bottom-6 left-4 right-4 bg-white rounded-xl p-5 flex flex-col gap-2 shadow-lg border border-slate-100/50">
                                    <div className="h-5 bg-zinc-200 rounded w-3/4 animate-pulse" />
                                    <div className="h-3 bg-zinc-100 rounded w-1/2 animate-pulse" />
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!isLoading && teams.length === 0 && (
                    <div className="text-center py-12 text-slate-400 text-sm uppercase tracking-widest" style={fontStyle}>
                        No team members found.
                    </div>
                )}

                {!isLoading && teams.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 mb-10 gap-x-6 gap-y-14 mx-auto items-stretch">
                        {teams.map((member: any, index: number) => (
                            <div
                                key={member.id ? `leader-${member.id}` : `leader-${index}`}
                                className="relative w-full aspect-[4/4]"
                                style={fontStyle}
                            >
                                <div className="absolute inset-0 -translate-x-2 translate-y-2 rounded-[24px] bg-secondary -z-10" />

                                <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-slate-100">
                                    {member.image ? (
                                        <Image
                                            src={getImageUrl(member.image)}
                                            alt={member.name}
                                            fill
                                            unoptimized
                                            className="object-cover object-top"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-secondary/10 flex items-center justify-center text-secondary font-bold text-2xl">
                                            {member.name.charAt(0)}
                                        </div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                </div>

                                <div className="absolute -bottom-10 left-4 right-4 z-10 bg-white rounded-xl p-4 sm:p-5 shadow-lg flex flex-col justify-center gap-1 border border-slate-100/50">
                                    <h3 className="text-lg sm:text-xl font-bold text-slate-800" style={fontStyle}>
                                        {member.name}
                                    </h3>
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500" style={fontStyle}>
                                        {member.position}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}
