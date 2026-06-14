"use client"

import * as React from "react"
import { Inter } from "next/font/google";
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
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"] });

export default function TempTwoHeroSection() {
    const [checkIn, setCheckIn] = useState<Date | undefined>();
    const [checkOut, setCheckOut] = useState<Date | undefined>();
    const [selectedRoom, setSelectedRoom] = useState("");

    const { header_and_hero, room_types } = useAppSelector(
        (state) => state.websiteContent,
    );

    const heroTitle = header_and_hero?.title ?? "";
    const heroSubtitle = header_and_hero?.sub_title ?? "";
    const heroImage = header_and_hero?.background_image ?? "";
    const heroImageFinalUrl = getImageUrl(heroImage);

    return (
        <section className="relative min-h-screen w-full overflow-hidden text-background">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${heroImageFinalUrl}')` }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-foreground/50" />

            {/* Hero Content */}
            <div className="max-w-7xl mx-auto relative z-10 flex min-h-screen flex-col items-start justify-center text-start">
                <h1 className="font-serif text-5xl font-light tracking-wide md:text-6xl lg:text-8xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {heroTitle}
                </h1>

                <p className={`${inter.className} max-w-2xl mt-4 text-base leading-7 text-background/90 md:text-[18px] font-light`}>
                    {heroSubtitle}
                </p>
            </div>

            {/* Booking Bar */}
            <div className="absolute bottom-7 left-1/2 z-20 w-[94%] max-w-7xl -translate-x-1/2 bg-background p-4   lg:p-7">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                    {/* Check In */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-foreground">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/80">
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

                    {/* Check Out */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-foreground">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/80">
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
                    <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground">
                            Room Category
                        </label>

                        <Select
                            value={selectedRoom}
                            onValueChange={(value) => setSelectedRoom(value)}
                        >
                            <SelectTrigger className="h-12 w-full rounded-xl border border-border bg-background text-amber-500 font-semibold px-4 text-base shadow-none focus:ring-0">
                                <SelectValue placeholder="Select a room category" />
                            </SelectTrigger>

                            <SelectContent className="rounded-xl">
                                {room_types.length > 0 ? (
                                    room_types.map((room:any) => (
                                        <SelectItem className=" text-amber-500" key={room.id} value={room.slug}>
                                            {room.name}
                                        </SelectItem>
                                    ))
                                ) : (
                                    <>
                                        <SelectItem value="deluxe">Deluxe Room</SelectItem>
                                        <SelectItem value="executive">Executive Suite</SelectItem>
                                        <SelectItem value="luxury">Luxury Suite</SelectItem>
                                    </>
                                )}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Button */}
                    <div className="flex items-center justify-center px-2">
                        <Button className="h-14 w-full rounded-none bg-foreground text-sm font-semibold uppercase tracking-wide text-background hover:bg-foreground/40">
                            Check Availability
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
