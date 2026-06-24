"use client";

import Image from "next/image";
import { useTeams } from "@/hooks/public/about";
import { getImageUrl } from "@/utils/getImageUrl";

export default function LeaderSection() {
    const { data: teams = [], isLoading } = useTeams();

    return (
        <section className="w-full bg-white py-16 lg:py-24">
            <div className="container">
                <div className="mb-12 flex flex-col items-center">
                    <span
                        className="text-[10px] sm:text-xs font-bold tracking-[0.25em] uppercase text-primary block mb-3"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        Our People
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight uppercase text-[#0d0d0d]"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        Leadership Team
                    </h2>
                </div>

                {isLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="animate-pulse">
                                <div className="w-full aspect-[3/4] bg-zinc-200 mb-5" />
                                <div className="h-5 bg-zinc-200 rounded w-3/4 mb-2" />
                                <div className="h-3 bg-zinc-100 rounded w-1/2" />
                            </div>
                        ))}
                    </div>
                )}

                {!isLoading && teams.length === 0 && (
                    <div className="py-20 text-center text-zinc-400 text-sm tracking-widest uppercase">
                        No team members found
                    </div>
                )}

                {!isLoading && teams.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {teams.map((member: any, index: number) => (
                            <div key={member.id ?? index}>
                                <div className="relative w-full aspect-[4/5] overflow-hidden mb-5 group">
                                    <Image
                                        src={getImageUrl(member.image)}
                                        alt={member.name}
                                        fill
                                        unoptimized
                                        className="object-cover object-top transition-all duration-500 ease-in-out grayscale group-hover:grayscale-0 scale-100 group-hover:scale-105 cursor-pointer"
                                    />
                                </div>

                                <h3
                                    className="text-2xl sm:text-3xl font-bold tracking-wide uppercase text-[#0d0d0d] mb-1"
                                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                                >
                                    {member.name}
                                </h3>
                                <p
                                    className="text-base font-bold tracking-widest uppercase text-primary"
                                    style={{ fontFamily: "var(--font-inter), sans-serif" }}
                                >
                                    {member.position}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </section>
    );
}
