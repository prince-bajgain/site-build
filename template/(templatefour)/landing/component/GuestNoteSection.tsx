"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function GuestNoteSection() {
    return (
        <section className="w-full bg-primary py-20 lg:py-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center text-center">

                <p className="text-[15px] font-medium  uppercase text-neutral-1 mb-8 font-georgia">
                    A Guest&apos;s Note
                </p>

                <h2 className="text-neutral-1 font-gill-sans text-[15px] md:text-[18px] lg:text-[24px] leading-[1.45] font-bold">
                    “The Royal exceeds every expectation. The attention to detail
                    is extraordinary — from the fresh orchids in the lobby to
                    the perfectly turned-down beds each evening.”
                </h2>

                {/* User */}
                <div className="flex items-center gap-3 mt-8">

                    {/* Avatar */}
                    <div className="relative w-9 h-9 rounded-full overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200"
                            alt="Guest"
                            fill
                            className="object-cover"
                        />
                    </div>

                    {/* Name */}
                    <p className="text-[13px] tracking-[0.12em] uppercase text-background">
                        James Thorton
                    </p>
                </div>

                {/* Navigation Buttons */}
                <div className="flex items-center gap-4 mt-14">

                    {/* Prev */}
                    <button className="w-12 h-12 rounded-full bg-background hover:bg-background transition-all duration-200 flex items-center justify-center">
                        <ChevronLeft className="w-5 h-5 text-foreground" />
                    </button>

                    {/* Next */}
                    <button className="w-12 h-12 rounded-full bg-background/30 hover:bg-background transition-all duration-200 flex items-center justify-center">
                        <ChevronRight className="w-5 h-5 text-foreground" />
                    </button>
                </div>
            </div>
        </section>
    );
}