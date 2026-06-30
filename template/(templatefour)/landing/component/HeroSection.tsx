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
      <section className="relative w-full min-h-[90vh] md:min-h-190 flex items-center overflow-hidden">
        {/* Background Image */}
        <Image
          src={getImageUrl(heroImageFinalUrl)}
          alt={heroTitle}
          fill
          priority
          className="object-cover object-center"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/30 to-foreground/50 z-10" />

        {/* Hero Text */}
        <div className="relative z-20 px-5 sm:px-10 md:px-15 lg:px-16 -mt-10 md:-mt-15">
          <h1
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-background text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-light leading-[1.1] sm:leading-[1.05] max-w-2xl mb-3 sm:mb-5 tracking-tight"
          >
            {heroTitle}
          </h1>
          <p className="text-background/85 text-sm sm:text-base lg:text-lg font-light max-w-md leading-relaxed">
            {heroSubtitle}
          </p>
        </div>

        {/* ─── Booking Bar (desktop / tablet pill) ─── */}
 {/* Booking Bar */}
      <div className="absolute bottom-7 left-1/2 z-10 w-[94%] max-w-6xl -translate-x-1/2 bg-accent p-4 shadow-2xl lg:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Check In */}
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <div className="space-y-2">
              <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-secondary">
                Check-in
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="default"
                    className={cn(
                      "w-full h-12 justify-start text-primary font-bold bg-accent hover:bg-foreground border-r-slate-200 rounded-none transition-all px-5",
                      !checkIn && "text-slate-400 hover:text-secondary font-medium",
                      errors.checkIn && "border-red-400 hover:border-red-400"
                    )}
                  >
                    <CalendarIcon className="mr-3 h-4 w-4 text-secondary" strokeWidth={2.5} />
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
          </div>

          {/* Check Out */}
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <div className="space-y-2">
              <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-secondary">
                Check-out
              </label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="default"
                    className={cn(
                      "w-full h-12 justify-start text-primary font-bold bg-accent hover:bg-foreground border-r-slate-200 rounded-none transition-all px-5",
                      !checkOut && "text-slate-400 hover:text-secondary font-medium",
                      errors.checkOut && "border-red-400 hover:border-red-400"
                    )}
                  >
                    <CalendarIcon className="mr-3 h-4 w-4 text-secondary" strokeWidth={2.5} />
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
          </div>

          {/* Room Category */}
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-secondary">
              Room Category
            </label>
            <Select
              value={room}
              onValueChange={(val) => { setRoom(val); clearFieldError("room"); }}
            >
              <SelectTrigger
                size="default"
                className={cn(
                  "w-full h-12 bg-accent text-primary font-bold border-0 shadow-none rounded-none px-0 hover:bg-accent focus:ring-0",
                  !room && "text-slate-200 font-medium",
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

          {/* Button */}
          <div className="flex items-center justify-center px-2 mt-5">
            <Button
              onClick={handleCheckAvailability}
              className="h-14 w-full cursor-pointer rounded-none bg-secondary text-sm font-semibold uppercase tracking-wide text-accent hover:bg-secondary/90"
            >
              Check Availability
            </Button>
          </div>
        </div>
      </div>
    </section>


    </main>
  );
}