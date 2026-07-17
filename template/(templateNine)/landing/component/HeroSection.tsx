"use client";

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
import { useRouter } from "next/navigation";
import { useState } from "react";

type BookingBarErrors = {
    checkIn?: string;
    checkOut?: string;
    room?: string;
};

function FieldError({ message }: { message?: string }) {
    if (!message) return null;
    return <p className="mt-1 text-xs font-medium text-red-500"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}>{message}</p>;
}

export default function HotelDarbarHero() {
    const router = useRouter();

    const { header_and_hero, room_types } = useAppSelector(
        (state) => state.websiteContent,
    );

    const heroTitle = header_and_hero?.title ?? "";
    const heroSubtitle = header_and_hero?.sub_title ?? "";
    const heroImage = header_and_hero?.background_image ?? "";
    const heroImageFinalUrl = getImageUrl(heroImage);

    const [checkIn, setCheckIn] = useState<Date | undefined>();
    const [checkOut, setCheckOut] = useState<Date | undefined>();
    const [room, setRoom] = useState<string>("");
    const [errors, setErrors] = useState<BookingBarErrors>({});

    const clearFieldError = (field: keyof BookingBarErrors) =>
        setErrors((prev) => ({ ...prev, [field]: undefined }));

    const validate = (): boolean => {
        const newErrors: BookingBarErrors = {};

        if (!checkIn) newErrors.checkIn = "Please select a check-in date.";
        if (!checkOut) newErrors.checkOut = "Please select a check-out date.";
        else if (checkIn && checkOut < checkIn)
            newErrors.checkOut = "Check-out must be after check-in.";
        if (!room) newErrors.room = "Please select a room category.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCheckAvailability = () => {
        if (!validate()) return;

        const params = new URLSearchParams();
        if (checkIn) params.set("checkIn", format(checkIn, "yyyy-MM-dd"));
        if (checkOut) params.set("checkOut", format(checkOut, "yyyy-MM-dd"));
        if (room) params.set("room", room);

        router.push(`/booking?${params.toString()}`);
    };

    return (
        <section className="relative min-h-screen w-full overflow-hidden text-white">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${heroImageFinalUrl}')` }}
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-accent/45" />

            {/* Hero Text */}
            <div className="container relative z-10 flex h-full flex-col items-center justify-center text-center pt-68">
                <h1
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-5xl md:text-6xl lg:text-7xl font-light text-neutral-1 leading-tight mb-3 max-w-4xl"
                >
                    Welcome to {heroTitle}
                </h1>

                <p className="text-neutral-4 text-[12px] md:text-[14px] lg:text-[17px] font-light leading-relaxed max-w-3xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    {heroSubtitle}
                </p>
            </div>

            {/* Booking Bar */}
            <div className="absolute bottom-6 lg:bottom-15 left-1/2 z-20 w-[92%] max-w-6xl -translate-x-1/2 bg-neutral-1 p-3 shadow-2xl md:p-2">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">

                    {/* Check In */}
                    <div className="flex flex-col justify-center">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Check-In
                        </label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "w-full h-12 justify-start text-secondary text-left font-bold border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all",
                                        !checkIn && "text-slate-400 font-medium",
                                        errors.checkIn && "secondary/60 hover:secondary/60"
                                    )}
                                >
                                    <CalendarIcon className="mr-3 h-4 w-4 text-secondary" strokeWidth={2.5} />
                                    {checkIn ? format(checkIn, "MMM d, yyyy") : <span className="text-black">Arrival Date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                                <Calendar
                                    mode="single"
                                    selected={checkIn}
                                    onSelect={(date) => { setCheckIn(date); clearFieldError("checkIn"); }}
                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                />
                            </PopoverContent>
                        </Popover>
                        <FieldError message={errors.checkIn} />
                    </div>

                    {/* Check-Out */}
                    <div className="flex flex-col justify-center lg:px-8 lg:py-5">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Check-Out
                        </label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "w-full h-12 justify-start text-secondary text-left font-bold border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
                                        !checkOut && "text-slate-400 font-medium",
                                        errors.checkOut && "secondary/60 hover:secondary/60"
                                    )}
                                >
                                    <CalendarIcon className="mr-3 h-4 w-4 text-secondary" strokeWidth={2.5} />
                                    {checkOut ? format(checkOut, "MMM d, yyyy") : <span className="text-black">Departure Date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                                <Calendar
                                    mode="single"
                                    selected={checkOut}
                                    onSelect={(date) => { setCheckOut(date); clearFieldError("checkOut"); }}
                                    disabled={(date) => date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))}
                                />
                            </PopoverContent>
                        </Popover>
                        <FieldError message={errors.checkOut} />
                    </div>

                    {/* Room Category */}
                    <div className="relative flex flex-col justify-center lg:px-8 lg:py-5">
                        <label className="text-[11px] font-light tracking-[0.2em] uppercase text-neutral-11 mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                            Room Category
                        </label>
                        <div className="flex items-center">
                            <Select
                                value={room}
                                onValueChange={(val) => { setRoom(val); clearFieldError("room"); }}
                            >
                                <SelectTrigger
                                    className={cn(
                                        "w-full h-12 justify-start text-secondary text-left font-bold border-slate-100 rounded-2xl px-5 bg-white hover:bg-slate-50 hover:border-slate-200 transition-all",
                                        !room && "text-slate-400 font-medium",
                                        errors.room && "secondary/60 hover:secondary/60"
                                    )}
                                >
                                    <SelectValue placeholder={<span className="text-black">Select a room category</span>} />
                                </SelectTrigger>
                                <SelectContent>
                                    {room_types.length > 0 &&
                                        room_types.map((r) => (
                                            <SelectItem key={r.id} value={String(r.id)}>
                                                {r.name}
                                            </SelectItem>
                                        ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <FieldError message={errors.room} />
                    </div>

                    {/* Button */}
                    <div className="flex items-center justify-center px-2">
                        <Button
                            onClick={handleCheckAvailability}
                            className="w-50 rounded-none bg-light-4 hover:bg-secondary text-neutral-1 text-[11px] font-light tracking-[0.18em] uppercase px-2 py-2 lg:py-0 transition-colors duration-200 cursor-pointer whitespace-nowrap h-13"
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