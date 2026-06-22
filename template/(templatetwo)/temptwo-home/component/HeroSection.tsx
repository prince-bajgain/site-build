"use client"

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
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"] });

type BookingBarErrors = {
    checkIn?: string;
    checkOut?: string;
    room?: string;
};

function FieldError({ message }: { message?: string }) {
    if (!message) return null;
    return <p className="mt-1 text-xs font-medium text-red-500">{message}</p>;
}

export default function TempTwoHeroSection() {
    const router = useRouter();

    const [checkIn, setCheckIn] = useState<Date | undefined>();
    const [checkOut, setCheckOut] = useState<Date | undefined>();
    const [room, setRoom] = useState<string>("");
    const [errors, setErrors] = useState<BookingBarErrors>({});

    const { header_and_hero, room_types } = useAppSelector(
        (state) => state.websiteContent,
    );

    const heroTitle = header_and_hero?.title ?? "";
    const heroSubtitle = header_and_hero?.sub_title ?? "";
    const heroImage = header_and_hero?.background_image ?? "";
    const heroImageFinalUrl = getImageUrl(heroImage);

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
            <div className="absolute bottom-7 left-1/2 z-20 w-[94%] max-w-7xl -translate-x-1/2 bg-background p-4 lg:p-7">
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
                                        "w-full h-12 justify-start text-amber-500 text-left font-bold border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
                                        !checkIn && "text-slate-400 font-medium",
                                        errors.checkIn && "border-red-400 hover:border-red-400"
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
                                    onSelect={(date) => { setCheckIn(date); clearFieldError("checkIn"); }}
                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                />
                            </PopoverContent>
                        </Popover>
                        <FieldError message={errors.checkIn} />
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
                                        !checkOut && "text-slate-400 font-medium",
                                        errors.checkOut && "border-red-400 hover:border-red-400"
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
                                    onSelect={(date) => { setCheckOut(date); clearFieldError("checkOut"); }}
                                    disabled={(date) => date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))}
                                />
                            </PopoverContent>
                        </Popover>
                        <FieldError message={errors.checkOut} />
                    </div>

                    {/* Room Category */}
                    <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
                        <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground">
                            Room Category
                        </label>
                        <Select
                            value={room}
                            onValueChange={(val) => { setRoom(val); clearFieldError("room"); }}
                        >
                            <SelectTrigger
                                className={cn(
                                    "h-12 w-full rounded-xl border border-border bg-background text-amber-500 font-semibold px-4 text-base shadow-none focus:ring-0",
                                    errors.room && "border-red-400"
                                )}
                            >
                                <SelectValue placeholder="Select a room category" />
                            </SelectTrigger>
                            <SelectContent>
                                {room_types.map((r) => (
                                    <SelectItem key={r.id} value={String(r.id)}>
                                        {r.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FieldError message={errors.room} />
                    </div>

                    {/* Button */}
                    <div className="flex items-center justify-center px-2">
                        <Button
                            onClick={handleCheckAvailability}
                            className="h-14 cursor-pointer w-full rounded-none bg-foreground text-sm font-semibold uppercase tracking-wide text-background hover:bg-foreground/40"
                        >
                            Check Availability
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}