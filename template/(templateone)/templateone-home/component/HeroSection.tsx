"use client";

import * as React from "react";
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
import { BACKEND_URL } from "@/apiConfig/backendURL";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

export const getImageUrl = (path?: string | null) => {
  if (!path) return "/placeholder.jpg";

  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/media/")) {
    return `${BACKEND_URL}${path}`;
  }

  return `${BACKEND_URL}/media/${path}`;
};



export default function RoyalHotelHero() {
  const [checkIn, setCheckIn] = React.useState<Date | undefined>();
  const [checkOut, setCheckOut] = React.useState<Date | undefined>();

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
      <div className="absolute inset-0 bg-foreground/60" />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl font-light tracking-wide md:text-5xl lg:text-6xl">
          {heroTitle}
        </h1>
        <p className="mt-4 text-base leading-relaxed md:text-lg">
          {heroSubtitle}
        </p>
      </div>

      {/* Booking Bar */}
      <div className="absolute bottom-7 left-1/2 z-20 w-[94%] max-w-6xl -translate-x-1/2 rounded-md bg-background p-4 shadow-2xl lg:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Check In */}
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <div className="space-y-2">
              <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                Check-in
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
          </div>

          {/* Check Out */}
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <div className="space-y-2">
              <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
                Check-out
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
          </div>

          {/* Room Category — populated from Redux room_types */}
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Room Category
            </label>
            <Select>
              <SelectTrigger className="h-12 border-slate-100 rounded-2xl font-bold px-5 bg-white text-amber-500  hover:bg-slate-50 hover:border-slate-200 transition-all">
                <SelectValue placeholder="Select a room" />
              </SelectTrigger>
              <SelectContent>
                {room_types.length > 0 ? (
                  room_types.map((room) => (
                    <SelectItem key={room.id} value={room.slug}>
                      {room.name}
                    </SelectItem>
                  ))
                ) : (
                  // Fallback options while loading or if empty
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
            <Button className="h-14 w-full cursor-pointer rounded-none bg-primary text-sm font-semibold uppercase tracking-wide text-background hover:bg-primary">
              Check Availability
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}