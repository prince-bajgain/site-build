"use client"

import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"

import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

export default function RoyalHotelHero() {
    const [checkIn, setCheckIn] = React.useState("")
    const [checkOut, setCheckOut] = React.useState("")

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

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Hero Content */}
            <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
                <h1 className="font-serif text-5xl font-light tracking-wide md:text-7xl lg:text-8xl">
                    The Royal Hotel
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 md:text-xl">
                    Where world-class luxury meets the tranquil beauty of nature’s
                    finest landscapes.
                </p>
            </div>

            {/* Booking Bar */}
            <div className="absolute bottom-7 left-1/2 z-20 w-[94%] max-w-6xl -translate-x-1/2 rounded-md bg-white p-4 shadow-2xl lg:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                    {/* Check In */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-neutral-200">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-600">
                            Check-In
                        </label>

                        <input
                            type="date"
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            className="text-sm text-[#3d2f24] bg-transparent outline-none cursor-pointer w-full"
                        />
                    </div>

                    {/* Check Out */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-neutral-200">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-600">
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
                    <div className="flex flex-col justify-center px-4 lg:border-r border-neutral-200">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-yellow-600">
                            Room Category
                        </label>

                        <Select>
                            <SelectTrigger className="border-0 p-0 text-lg text-neutral-800 shadow-none focus:ring-0">
                                <SelectValue placeholder="Deluxe Room" />
                            </SelectTrigger>

                            <SelectContent>
                                <SelectItem value="deluxe">Deluxe Room</SelectItem>
                                <SelectItem value="executive">Executive Suite</SelectItem>
                                <SelectItem value="luxury">Luxury Suite</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Button */}
                    <div className="flex items-center justify-center px-2">
                        <Button className="h-14 w-full rounded-none bg-yellow-600 text-sm font-semibold uppercase tracking-wide text-white hover:bg-yellow-700">
                            Check Availability
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}