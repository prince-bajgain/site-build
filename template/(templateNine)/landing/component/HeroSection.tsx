"use client";

import * as React from "react";
import { useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { getImageUrl } from "@/utils/getImageUrl";
import { useState } from "react";

export default function HotelDarbarHero() {
    const { header_and_hero, room_types } = useAppSelector(
        (state) => state.websiteContent,
    );

    const heroTitle = header_and_hero?.title ?? "";
    const heroSubtitle = header_and_hero?.sub_title ?? "";
    const heroImage = header_and_hero?.background_image ?? "";
    const heroImageFinalUrl = getImageUrl(heroImage);

    const [checkIn, setCheckIn] = useState<Date | undefined>(new Date());
    const [checkOut, setCheckOut] = useState<Date | undefined>(new Date());

    const [category, setCategory] = useState("Deluxe Room");

    return (
        <section className="relative min-h-screen w-full overflow-hidden text-white">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${heroImageFinalUrl}')` }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/45" />

            {/* Hero Text */}
            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center pt-68">
                <h1
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-5xl md:text-6xl lg:text-7xl font-light text-neutral-1 leading-tight mb-3 max-w-4xl"
                >
                    {heroTitle}
                </h1>

                <p className="text-neutral-4 text-[12px] md:text-[14px] lg:text-[17px] font-light leading-relaxed max-w-3xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {heroSubtitle}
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

                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "w-full h-12 justify-start text-amber-500  text-left font-bold border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
                                        !checkIn && "text-slate-400 font-medium"
                                    )}
                                >
                                    <CalendarIcon className="mr-3 h-4 w-4 text-yellow-500" strokeWidth={2.5} />
                                    {checkIn ? format(checkIn, "MMM d, yyyy") : <span>Arrival Date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                                <Calendar
                                    mode="single"
                                    selected={checkIn}
                                    onSelect={setCheckIn}
                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}

                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    {/* Check-Out */}
                    <div className="flex flex-col justify-center px-8 py-5 ">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Check-Out
                        </label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "w-full h-12 justify-start text-amber-500 text-left font-bold border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
                                        !checkOut && "text-slate-400 font-medium"
                                    )}
                                >
                                    <CalendarIcon className="mr-3 h-4 w-4 text-yellow-500" strokeWidth={2.5} />
                                    {checkOut ? format(checkOut, "MMM d, yyyy") : <span>Departure Date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                                <Calendar
                                    mode="single"
                                    selected={checkOut}
                                    onSelect={setCheckOut}
                                    disabled={(date) => date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    {/* Room Category */}
                    <div className="relative flex flex-col justify-center px-8 py-5 ">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Room Category
                        </label>
                        <div className="flex items-center">
                            <Select>
                                <SelectTrigger className="h-12 w-50 border-slate-100 rounded-2xl font-bold px-5 bg-white text-amber-500  hover:bg-slate-50 hover:border-slate-200 transition-all">
                                    <SelectValue placeholder="Select a room category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {room_types.length > 0 ? (
                                        room_types.map((room) => (
                                            <SelectItem key={room.id} value={room.slug}>
                                                {room.name}
                                            </SelectItem>
                                        ))
                                    ) : (
                                        // Fallback options while loading or if empty
                                        <>
                                            <SelectItem value="deluxe">Deluxe Room</SelectItem>
                                            <SelectItem value="executive">Executive Suite</SelectItem>
                                            <SelectItem value="luxury">Luxury Suite</SelectItem>
                                        </>
                                    )}
                                </SelectContent>
                            </Select>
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
