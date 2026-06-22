"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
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
import { useState } from "react";
import { getImageUrl } from "@/utils/getImageUrl";
import Image from "next/image";

type BookingBarErrors = {
  checkIn?: string;
  checkOut?: string;
  room?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-medium text-red-500">{message}</p>;
}

export default function HeroSection() {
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
    <section className="relative w-full h-screen min-h-150">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={getImageUrl(heroImageFinalUrl)}
          fill
          alt={heroTitle}
          className="w-full h-full object-cover grayscale"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Hero text — centered */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
        <h1
          className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white tracking-tight leading-none mb-5"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {heroTitle}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-md leading-relaxed font-light">
          {heroSubtitle}
        </p>
      </div>

      <div className="absolute bottom-16 left-0 right-0 z-20 px-4 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto bg-white rounded-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">

            {/* Check-in */}
            <div className="flex flex-col justify-center px-6 sm:px-8 py-5 border-b sm:border-b-0 sm:border-r border-gray-200">
              <label className="text-sm tracking-[0.15em] uppercase font-semibold text-gray-900 mb-1.5">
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

            {/* Check-out */}
            <div className="flex flex-col justify-center px-6 sm:px-8 py-5 border-b sm:border-b-0 lg:border-r border-gray-200">
              <label className="text-sm tracking-[0.15em] uppercase font-semibold text-gray-900 mb-1.5">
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

            {/* Room category */}
            <div className="relative flex flex-col justify-center px-6 sm:px-8 py-5 border-b lg:border-b-0 lg:border-r border-gray-200">
              <label className="text-sm tracking-[0.15em] uppercase font-semibold text-gray-900 mb-1.5">
                Room Category
              </label>
              <div className="flex items-center justify-between">
                <Select
                  value={room}
                  onValueChange={(val) => { setRoom(val); clearFieldError("room"); }}
                >
                  <SelectTrigger
                    className={cn(
                      "h-12 border-slate-100 rounded-2xl font-bold px-5 bg-white text-amber-500 hover:bg-slate-50 hover:border-slate-200 transition-all",
                      errors.room && "border-red-400 hover:border-red-400"
                    )}
                  >
                    <SelectValue placeholder="Select a room" />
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

            {/* CTA */}
            <button
              onClick={handleCheckAvailability}
              className="bg-black text-white text-base font-medium tracking-wide cursor-pointer px-10 py-6 hover:bg-gray-900 transition-colors duration-200 whitespace-nowrap w-full lg:w-auto"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}