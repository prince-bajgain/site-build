"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"

import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export default function TempTwoHeroSection() {
    const [checkIn, setCheckIn] = React.useState("")
    const [checkOut, setCheckOut] = React.useState("")

    return (
        <section className="relative min-h-screen w-full overflow-hidden text-background">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop')",
                }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-foreground/50" />

            {/* Hero Content */}
            <div className="max-w-7xl mx-auto relative z-10 flex min-h-screen flex-col items-start justify-center text-start">
                <h1 className="font-serif text-5xl font-light tracking-wide md:text-6xl lg:text-8xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    The Himalaya Hotel
                </h1>

                <p className={`${inter.className} max-w-2xl mt-4 text-base leading-7 text-background/90 md:text-[18px] font-light`}>
                    Where world-class luxury meets the tranquil beauty of nature's finest landscapes.
                </p>
            </div>

            {/* Booking Bar */}
            <div className="absolute bottom-7 left-1/2 z-20 w-[94%] max-w-7xl -translate-x-1/2 bg-background p-4   lg:p-7">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                    {/* Check In */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-background">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/80">
                            Check-In
                        </label>

                        <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="text-sm text-foreground bg-transparent outline-none cursor-pointer w-full"
                        />
                    </div>

                    {/* Check Out */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-foreground">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/80">
                            Check-Out
                        </label>

                        <input
                            type="date"
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            className="text-sm text-foreground bg-transparent outline-none cursor-pointer w-full"
                        />
                    </div>

                    {/* Room Category */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-background">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground">
                            Room Category
                        </label>

                        <Select>
                            <SelectTrigger className="border-0 p-0 text-lg text-foreground shadow-none ">
                                <SelectValue placeholder="Deluxe Room" />
                            </SelectTrigger>

                            <SelectContent className="">
                                <SelectItem value="deluxe">Deluxe Room</SelectItem>
                                <SelectItem value="executive">Executive Suite</SelectItem>
                                <SelectItem value="luxury">Luxury Suite</SelectItem>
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
