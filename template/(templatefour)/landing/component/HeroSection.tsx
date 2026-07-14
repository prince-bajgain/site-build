"use client"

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
import Image from "next/image";
import { useState } from "react";
import { getImageUrl } from "@/utils/getImageUrl";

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
    <main className="w-full bg-background">
      {/* ─── Hero Section ─── */}
      <section className="relative w-full min-h-screen flex items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src={getImageUrl(heroImageFinalUrl)}
          alt={heroTitle}
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/38 z-10" />

        {/* Hero Text */}
        <div className="container mx-auto">
          <div className="relative z-20 px-12 -mt-24 sm:-mt-10 md:-mt-15">
            <h1
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-white  text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light leading-[1.1] sm:leading-[1.05]  mb-3 sm:mb-5 tracking-tight"
            >
              Welcome To The {heroTitle}
            </h1>
            <p className="text-white text-sm sm:text-base lg:text-lg font-light max-w-2xl leading-relaxed">
              {heroSubtitle}
            </p>
          </div>
        </div>

        <div className="container mx-auto">
          {/* ─── Booking Bar (desktop / tablet pill) ─── */}
          <div className="hidden md:block absolute bottom-10 left-8 right-8 lg:left-17 lg:right-17 z-20">
            <div className="bg-white rounded-full shadow-2xl overflow-visible grid grid-cols-[1fr_1fr_1.3fr_auto]">

              {/* Check-In */}
              <div className="flex flex-col justify-center px-7 py-4 lg:px-9 lg:py-5">
                <label className="text-[13px] tracking-[0.18em] uppercase text-accent font-medium mb-1.5">
                  Check-In
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full h-12 cursor-pointer justify-start text-accent text-left font-light rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
                        !checkIn && "font-medium",
                        errors.checkIn && "border-red-400 hover:border-red-400"
                      )}
                    >
                      <CalendarIcon className="mr-3 h-4 w-4 shrink-0 " strokeWidth={2.5} />
                      <span className="truncate">
                        {checkIn ? format(checkIn, "MMM d, yyyy") : <span>Check-in</span>}
                      </span>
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
              <div className="flex flex-col justify-center px-7 py-4 lg:px-9 lg:py-5">
                <label className="text-[13px] tracking-[0.18em] uppercase text-accent font-medium mb-1.5">
                  Check-Out
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full h-12 cursor-pointer justify-start text-accent text-left font-light rounded-2xl border-0 shadow-none hover:bg-slate-50 transition-all px-5 focus-visible:ring-0",
                        !checkOut && "font-medium",
                        errors.checkOut && "ring-1 ring-red-400"
                      )}
                    >
                      <CalendarIcon className="mr-3 h-4 w-4 shrink-0 " strokeWidth={2.5} />
                      <span className="truncate">
                        {checkOut ? format(checkOut, "MMM d, yyyy") : <span>Check-out</span>}
                      </span>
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
              <div className="relative flex flex-col justify-center px-7 py-4 lg:px-9 lg:py-5">
                <label className="text-[13px] tracking-[0.18em] uppercase text-accent font-medium mb-1.5">
                  Room Category
                </label>
                <Select
                  value={room}
                  onValueChange={(val) => { setRoom(val); clearFieldError("room"); }}
                >
                  <SelectTrigger
                    className={cn(
                      "h-12 w-60 rounded-xl border-0 bg-background text-accent font-light px-4 text-base shadow-none focus:ring-0",
                      errors.room && "ring-1 ring-red-400"
                    )}
                  >
                    <SelectValue placeholder="Select room category" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    {room_types.length > 0 &&
                      room_types.map((r: any) => (
                        <SelectItem className="bg-accent cursor-pointer" key={r.id} value={String(r.slug)}>
                          {r.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                <FieldError message={errors.room} />
              </div>

              {/* CTA */}
              <div className="flex items-center px-3 py-3">
                <button
                  onClick={handleCheckAvailability}
                  className="bg-secondary text-white text-sm font-medium tracking-wide rounded-full px-5 cursor-pointer  transition-colors duration-200 whitespace-nowrap py-5"
                >
                  Check Availability
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* ─── Booking Card (mobile, overlaid on hero image) ─── */}
        <div className="md:hidden absolute bottom-6 left-5 right-5 z-20">
          <div className="bg-white rounded-2xl shadow-2xl px-5 py-5 flex flex-col gap-4">

            {/* Check-In */}
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  onClick={() => clearFieldError("checkIn")}
                  className="flex flex-col items-start text-left"
                >
                  <span className="text-[11px] tracking-[0.18em] uppercase text-accent font-medium mb-1">
                    Check-In
                  </span>
                  <span className={cn(
                    "text-base font-semibold text-foreground",
                    !checkIn && " font-normal"
                  )}>
                    {checkIn ? format(checkIn, "MM/dd/yyyy") : "mm/dd/yyyy"}
                  </span>
                </button>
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

            <div className="h-px bg-border" />

            {/* Check-Out */}
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  onClick={() => clearFieldError("checkOut")}
                  className="flex flex-col items-start text-left"
                >
                  <span className="text-[11px] tracking-[0.18em] uppercase text-accent font-medium mb-1">
                    Check-Out
                  </span>
                  <span className={cn(
                    "text-base font-semibold text-foreground",
                    !checkOut && "text-foreground/40 font-normal"
                  )}>
                    {checkOut ? format(checkOut, "MM/dd/yyyy") : "mm/dd/yyyy"}
                  </span>
                </button>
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

            <div className="h-px bg-border" />

            {/* Room Category */}
            <div className="flex flex-col items-start">
              <label className="text-[11px] tracking-[0.18em] uppercase text-accent font-medium mb-1">
                Room Category
              </label>
              <Select
                value={room}
                onValueChange={(val) => { setRoom(val); clearFieldError("room"); }}
              >
                <SelectTrigger
                  className={cn(
                    "h-9 w-full border-none bg-transparent p-0 text-base font-semibold text-foreground shadow-none focus:ring-0 [&>svg]:opacity-60",
                    !room && "text-foreground/40 font-normal",
                    errors.room && "text-red-500"
                  )}
                >
                  <SelectValue placeholder="Select room category" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {room_types.length > 0 &&
                    room_types.map((r: any) => (
                      <SelectItem key={r.id} value={String(r.slug)}>
                        {r.name}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            <FieldError message={errors.room} />

            {/* CTA */}
            <button
              onClick={handleCheckAvailability}
              className="bg-secondary text-white text-sm font-medium tracking-wide rounded-full px-5 py-4 cursor-pointer  transition-colors duration-200 w-full mt-1"
            >
              Check Availability
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}