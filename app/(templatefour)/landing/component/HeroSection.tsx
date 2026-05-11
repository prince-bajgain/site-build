"use client";

import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useHeroHeader } from "@/hooks/public/hero-header";

export default function HeroSection() {
    const { data } = useHeroHeader();
    const hero = data?.data;
    const title = hero?.title || "Welcome to Easy Stay";
    const subTitle = hero?.sub_title || "Clean, comfortable rooms in prime locations — without the premium price tag. Book direct and save up to 30%.";
    const bannerImage = hero?.background_image;

    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [category, setCategory] = useState("Deluxe Room");

    return (
        <main className="w-full bg-[#FBF0E7]">

            {/* ─── Hero Section ─── */}
            <section className="relative w-full min-h-[760px] flex items-center overflow-hidden">
                {/* Background Image */}
                <Image
                    src={bannerImage || "/goa_baech.jpg"}
                    alt="Easy Stay Hero"
                    fill    
                    priority
                    className="object-cover object-center"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50 z-10" />

                {/* Hero Text */}
                <div className="relative z-20 px-16 mt-[-60px]">
                    <h1
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-white text-6xl lg:text-8xl font-light leading-[1.05] max-w-2xl mb-5 tracking-tight"
                    >
                        {title}
                    </h1>
                    <p className="text-white/85 text-base lg:text-lg font-light max-w-md leading-relaxed">
                        {subTitle}
                    </p>
                </div>

                {/* ─── Booking Bar ─── */}
                <div className="absolute bottom-10 left-17 right-17 z-20">
                    <div className="bg-white rounded-full shadow-2xl overflow-hidden grid grid-cols-[1fr_1fr_1.3fr_auto]">

                        {/* Check-In */}
                        <div className="flex flex-col justify-center px-9 py-5 border-r border-[#ede8e2]">
                            <label className="text-[13px] tracking-[0.18em] uppercase text-neutral-11 font-medium mb-1.5">
                                Check-In
                            </label>
                            <input
                                type="date"
                                value={checkIn}
                                onChange={(e) => setCheckIn(e.target.value)}
                                className="text-sm text-[#3d2f24] bg-transparent outline-none cursor-pointer w-full"
                            />
                        </div>

                        {/* Check-Out */}
                        <div className="flex flex-col justify-center px-9 py-5 border-r border-[#ede8e2]">
                            <label className="text-[13px] tracking-[0.18em] uppercase text-neutral-11 font-medium mb-1.5">
                                Check-Out
                            </label>
                            <input
                                type="date"
                                value={checkOut}
                                onChange={(e) => setCheckOut(e.target.value)}
                                className="text-sm text-[#3d2f24] bg-transparent outline-none cursor-pointer w-full"
                            />
                        </div>

                        {/* Room Category */}
                        <div className="relative flex flex-col justify-center px-9 py-5 border-r border-[#ede8e2]">
                            <label className="text-[13px] tracking-[0.18em] uppercase text-neutral-11 font-medium mb-1.5">
                                Room Category
                            </label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="text-sm text-[#3d2f24] bg-transparent outline-none cursor-pointer appearance-none w-full pr-6"
                            >
                                <option value="Deluxe Room">Deluxe Room</option>
                                <option value="Superior Room">Superior Room</option>
                                <option value="Junior Suite">Junior Suite</option>
                                <option value="Executive Suite">Executive Suite</option>
                                <option value="Presidential Suite">Presidential Suite</option>
                            </select>
                            <ChevronDown
                                className="absolute right-8 bottom-[22px] w-4 h-4 text-neutral-11 pointer-events-none"
                                strokeWidth={1.5}
                            />
                        </div>

                        {/* CTA */}
                        <div className="flex items-center px-3 py-3">
                            <button className="bg-[#D4680A] text-white text-sm font-medium tracking-wide rounded-full px-8 cursor-pointer hover:bg-[#b85c09] transition-colors duration-200 whitespace-nowrap h-full min-h-[52px]">
                                Check Availability
                            </button>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}