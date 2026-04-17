
"use client";

import { useState } from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Button } from "../../ui/button";

export default function BookingLanding() {
    const [checkIn, setCheckIn] = useState<Date>();
    const [checkOut, setCheckOut] = useState<Date>();
    const [roomCategory, setRoomCategory] = useState("deluxe");

    return (
        <div className="font-serif">


            {/* ── Booking Bar ── */}
            <div className="relative z-10 max-w-7xl mx-auto -mt-9 px-4">
                <div className="bg-[#FDFDFD] border border-[#e8e0d0] grid grid-cols-1 md:grid-cols-[1fr_1fr_1.2fr_auto]">

                    {/* Check-In */}
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button className="flex flex-col gap-1 px-5 py-4 border-b md:border-b-0 md:border-r border-[#e8e0d0] text-left hover:bg-[#fdfbf7] transition-colors">
                                <span className="font-sans text-[9px] tracking-[2px] font-medium text-[#C9960C] uppercase">
                                    Check-In
                                </span>
                                <span className={cn("font-serif text-[15px]", checkIn ? "text-[#2a2218]" : "text-[#c4a96a]")}>
                                    {checkIn ? format(checkIn, "MM/dd/yyyy") : "mm/dd/yyyy"}
                                </span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} initialFocus />
                        </PopoverContent>
                    </Popover>

                    {/* Check-Out */}
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button className="flex flex-col gap-1 px-5 py-4 border-b md:border-b-0 md:border-r border-[#e8e0d0] text-left hover:bg-[#fdfbf7] transition-colors">
                                <span className="font-sans text-[9px] tracking-[2px] font-medium text-[#C9960C] uppercase">
                                    Check-Out
                                </span>
                                <span className={cn("font-serif text-[15px]", checkOut ? "text-[#2a2218]" : "text-[#c4a96a]")}>
                                    {checkOut ? format(checkOut, "MM/dd/yyyy") : "mm/dd/yyyy"}
                                </span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} initialFocus />
                        </PopoverContent>
                    </Popover>

                    {/* Room Category */}
                    <Select value={roomCategory} onValueChange={setRoomCategory}>
                        <SelectTrigger className="flex flex-col items-start gap-1 px-5 py-4 h-auto border-0 border-b md:border-b-0 rounded-none shadow-none hover:bg-[#fdfbf7] focus:ring-0">
                            <span className="font-sans text-[9px] tracking-[2px] font-medium text-[#C9960C] uppercase">
                                Room Category
                            </span>
                            <SelectValue className="font-serif text-[15px] text-[#2a2218]" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="standard">Standard Room</SelectItem>
                            <SelectItem value="deluxe">Deluxe Room</SelectItem>
                            <SelectItem value="junior-suite">Junior Suite</SelectItem>
                            <SelectItem value="royal-suite">Royal Suite</SelectItem>
                            <SelectItem value="presidential">Presidential Suite</SelectItem>
                        </SelectContent>
                    </Select>

                    {/* CTA */}
                    <Button
                        className="bg-[#C9960C] hover:bg-[#9a7c24] text-FDFDFD font-sans text-[10px] tracking-[3px] font-medium uppercase px-7 py-4 transition-all hover:tracking-[4px] FDFDFDspace-nowrap"
                    >
                        Check<br />Availability
                    </Button>
                </div>
            </div>

        </div>
    );
}