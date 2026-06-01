"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react";

export default function HotelDarbarHero() {
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [category, setCategory] = useState("Deluxe Room");

    return (
        <section className="relative min-h-screen w-full overflow-hidden text-white">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop')",
                }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/45" />

            {/* Hero Text */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center pt-68">
                <h1
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-5xl md:text-6xl lg:text-7xl font-light text-neutral-1 leading-tight mb-3 max-w-4xl"
                >
                    Welcome to Hotel Darbar
                </h1>

                <p className="text-neutral-4 text-[12px] md:text-[14px] lg:text-[17px] font-light leading-relaxed max-w-3xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Clean, comfortable rooms in prime locations — without the premium
                    price tag.
                    <br />
                    Book direct and save up to 30%.
                </p>
            </div>

            {/* Booking Bar */}

            <div className="absolute bottom-15 left-1/2 z-20 w-[96%] max-w-7xl -translate-x-1/2 bg-neutral-1 p-3 shadow-2xl md:p-2">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                    {/* Check In */}
                    <div className="flex flex-col justify-center px-4 ">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Check-In
                        </label>

                        <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="text-sm text-[#1A1A2E] bg-transparent outline-none cursor-pointer w-full"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        />
                    </div>

                    {/* Check-Out */}
                    <div className="flex flex-col justify-center px-8 py-5 ">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Check-Out
                        </label>
                        <input
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="text-sm text-[#1A1A2E] bg-transparent outline-none cursor-pointer w-full"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        />
                    </div>

                    {/* Room Category */}
                    <div className="relative flex flex-col justify-center px-8 py-5 ">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Room Category
                        </label>
                        <div className="flex items-center">
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="text-sm text-[#1A1A2E] bg-transparent outline-none cursor-pointer appearance-none w-full pr-6"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                <option value="Deluxe Room">Deluxe Room</option>
                                <option value="Premium Suite">Premium Suite</option>
                                <option value="Presidential Villa">Presidential Villa</option>
                                <option value="Executive Suite">Executive Suite</option>
                            </select>
                            <ChevronDown
                                className="absolute right-6 w-4 h-4 text-neutral-400 pointer-events-none"
                                strokeWidth={1.5}
                            />
                        </div>
                    </div>


                    {/* Button */}
                    <div className="flex items-center justify-center px-2">
                        <Button className="w-50 rounded-none bg-light-4 hover:bg-red-800 text-neutral-1 text-[11px] font-light tracking-[0.18em] uppercase px-2 py-2 lg:py-0 transition-colors duration-200 cursor-pointer whitespace-nowrap h-13 "
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >

                            Check Availability
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
