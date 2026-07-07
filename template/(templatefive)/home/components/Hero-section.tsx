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
        <div className="absolute inset-0 bg-primary/40" />
      </div>

      {/* Hero text — centered */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-5">
        <h1
          className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-light text-white tracking-tight leading-none mb-5"
          style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
        >
          {heroTitle}
        </h1>
        <p className="text-sm sm:text-base text-white leading-relaxed font-light">
          {heroSubtitle}
        </p>
      </div>

      <div className="container absolute bottom-16 left-0 right-0 z-20">
        <div className="mx-auto bg-white shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">

            {/* Check-in */}
            <div className="flex flex-col justify-center border-b border-gray-200 px-6 py-5 sm:border-b-0 sm:border-r">
              <label className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                Check-In
              </label>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "h-12 w-full justify-start  border border-slate-200 bg-white px-4 text-left font-semibold text-amber-500 shadow-none hover:bg-white hover:border-slate-200 focus:ring-0",
                      !checkIn && "text-slate-400",
                      errors.checkIn && "border-red-400"
                    )}
                  >
                    {checkIn ? (
                      format(checkIn, "MMM d, yyyy")
                    ) : (
                      <span>Arrival Date</span>
                    )}
                  </Button>
                </PopoverTrigger>

                <PopoverContent
                  className="w-auto overflow-hidden -lg border-none p-0 shadow-xl"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={checkIn}
                    onSelect={(date) => {
                      setCheckIn(date);
                      clearFieldError("checkIn");
                    }}
                    disabled={(date) =>
                      date < new Date(new Date().setHours(0, 0, 0, 0))
                    }
                  />
                </PopoverContent>
              </Popover>

              <FieldError message={errors.checkIn} />
            </div>

            {/* Check-out */}
            <div className="flex flex-col justify-center border-b border-gray-200 px-6 py-5 sm:border-b-0 lg:border-r">
              <label className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                Check-Out
              </label>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "h-12 w-full justify-start  border border-slate-200 bg-white px-4 text-left font-semibold text-amber-500 shadow-none hover:bg-white hover:border-slate-200 focus:ring-0",
                      !checkOut && "text-slate-400",
                      errors.checkOut && "border-red-400"
                    )}
                  >
                    {checkOut ? (
                      format(checkOut, "MMM d, yyyy")
                    ) : (
                      <span>Departure Date</span>
                    )}
                  </Button>
                </PopoverTrigger>

                <PopoverContent
                  className="w-auto overflow-hidden -lg border-none p-0 shadow-xl"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={checkOut}
                    onSelect={(date) => {
                      setCheckOut(date);
                      clearFieldError("checkOut");
                    }}
                    disabled={(date) =>
                      date <
                      (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))
                    }
                  />
                </PopoverContent>
              </Popover>

              <FieldError message={errors.checkOut} />
            </div>

            {/* Room Category */}
            <div className="flex flex-col justify-center border-b border-gray-200 px-6 py-5 lg:border-b-0 lg:border-r">
              <label className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-accent">
                Room Category
              </label>

              <Select
                value={room}
                onValueChange={(val) => {
                  setRoom(val);
                  clearFieldError("room");
                }}
              >
                <SelectTrigger
                  className={cn(
                    "h-12 w-full  border border-slate-200 bg-white px-4 font-semibold text-amber-500 shadow-none hover:bg-white hover:border-slate-200 focus:ring-0",
                    errors.room && "border-red-400"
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

              <FieldError message={errors.room} />
            </div>

            {/* CTA */}
            <button
              onClick={handleCheckAvailability}
              className="h-full min-h-22 w-full cursor-pointer bg-secondary px-8 text-base font-medium tracking-wide text-white transition-colors duration-200 hover:bg-accent hover:text-black lg:min-h-0 lg:h-auto lg:w-auto"
            >
              Check Availability
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}