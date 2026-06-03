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

export default function RoyalHotelHero() {
  const [checkIn, setCheckIn] = React.useState("");
  const [checkOut, setCheckOut] = React.useState("");

  const commonHomePageData = useAppSelector(
    (state) => state.websiteContent,
  ) as any;

  const heroTitle =
    commonHomePageData?.hero?.title ||
    commonHomePageData?.title ||
    "The Royal Hotel";
  const heroSubtitle =
    commonHomePageData?.hero?.subtitle ||
    commonHomePageData?.hero?.sub_title ||
    commonHomePageData?.sub_title ||
    "Where world-class luxury meets the tranquil beauty of nature’s finest landscapes.";
  const heroImage =
    commonHomePageData?.hero?.background_image ||
    commonHomePageData?.hero?.backgroundImage ||
    commonHomePageData?.background_image ||
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop";

  return (
    <section className="relative min-h-screen w-full overflow-hidden text-background">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('${heroImage}')`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-foreground/60" />

      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl font-light tracking-wide md:text-5xl lg:text-6xl">
          {heroTitle}
        </h1>

        <p className="mt-4  text-base leading-relaxed text-foreground/20 md:text-lg">
          {heroSubtitle}
        </p>
      </div>

      {/* Booking Bar */}
      <div className="absolute bottom-7 left-1/2 z-20 w-[94%] max-w-5xl -translate-x-1/2 rounded-md bg-background p-4 shadow-2xl lg:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {/* Check In */}
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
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
          <div className="flex flex-col justify-center px-4 lg:border-r border-background">
            <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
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
          <div className="flex flex-col justify-center px-4 lg:border-r border-foreground/20">
            <label className="mb-2 text-sm font-semibold uppercase tracking-wide text-primary">
              Room Category
            </label>

            <Select>
              <SelectTrigger className="border-0 p-0 text-lg text-foreground shadow-none focus:ring-0">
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
            <Button className="h-14 w-full rounded-none bg-primary text-sm font-semibold uppercase tracking-wide text-background hover:bg-primary">
              Check Availability
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
