"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Check } from "lucide-react";

const fieldFont = { fontFamily: "var(--font-inter), sans-serif" };

export default function TempEightBookingConfirmedPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const booking = {
    guestName: sp.get("guestName") ?? "Guest",
    phone: sp.get("phone") ?? "",
    room: sp.get("room") ?? "",
    checkIn: sp.get("checkIn") ?? "",
    checkOut: sp.get("checkOut") ?? "",
    nights: sp.get("nights") ?? "",
    roomPrice: sp.get("roomPrice") ?? "",
    specialRequests: sp.get("specialRequests") ?? "None",
  };

  return (
    <main className="bg-white min-h-screen py-16 px-4 md:px-6 flex flex-col items-center">
      {/* Success Icon */}
      <div className="w-16 h-16 rounded-full border-2 border-primary flex items-center justify-center p-1.5 mb-6">
        <div className="w-full h-full rounded-full bg-primary flex items-center justify-center">
          <Check className="w-6 h-6 text-white" strokeWidth={3} />
        </div>
      </div>

      {/* Heading */}
      <h1
        style={fieldFont}
        className="text-3xl md:text-4xl font-extrabold text-[#0d0d0d] tracking-tight mb-2 text-center"
      >
        Booking Confirmed
      </h1>
      <p
        style={fieldFont}
        className="text-sm text-zinc-500 mb-10 text-center max-w-md"
      >
        Thank you {booking.guestName.split(" ")[0]}! Your reservation is confirmed
      </p>

      {/* Booking Details Card */}
      <div className="w-full max-w-2xl border border-zinc-100 bg-[#fbfbfb] shadow-sm overflow-hidden">
        {/* Card Header */}
        <div className="bg-primary px-6 md:px-8 py-4">
          <h2
            style={fieldFont}
            className="text-white text-base md:text-lg font-bold tracking-wider"
          >
            Booking Details
          </h2>
        </div>

        {/* Card Body */}
        <div className="p-6 md:p-8">
          {/* Guest Name & Phone */}
          <div className="mb-6">
            <h3
              style={fieldFont}
              className="text-lg md:text-xl font-bold text-[#0d0d0d]"
            >
              {booking.guestName}
            </h3>
            <p
              style={fieldFont}
              className="text-sm text-zinc-500 mt-0.5"
            >
              {booking.phone}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-zinc-200">
            <div>
              <p
                style={fieldFont}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1"
              >
                Room
              </p>
              <p
                style={fieldFont}
                className="text-sm font-semibold text-[#0d0d0d]"
              >
                {booking.room}
              </p>
            </div>
            <div>
              <p
                style={fieldFont}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1"
              >
                Check-In Date
              </p>
              <p
                style={fieldFont}
                className="text-sm font-semibold text-[#0d0d0d]"
              >
                {booking.checkIn}
              </p>
            </div>
            <div>
              <p
                style={fieldFont}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1"
              >
                Check-Out Date
              </p>
              <p
                style={fieldFont}
                className="text-sm font-semibold text-[#0d0d0d]"
              >
                {booking.checkOut}
              </p>
            </div>
            <div>
              <p
                style={fieldFont}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1"
              >
                Nights
              </p>
              <p
                style={fieldFont}
                className="text-sm font-semibold text-[#0d0d0d]"
              >
                {booking.nights}
              </p>
            </div>
            <div>
              <p
                style={fieldFont}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1"
              >
                Room Price
              </p>
              <p
                style={fieldFont}
                className="text-sm font-semibold text-[#0d0d0d]"
              >
                Rs {booking.roomPrice}
              </p>
            </div>
            <div>
              <p
                style={fieldFont}
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-1"
              >
                Special Requests
              </p>
              <p
                style={fieldFont}
                className="text-sm font-semibold text-[#0d0d0d] break-words"
              >
                {booking.specialRequests}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-zinc-200">
            <button
              onClick={() => router.push("/hotelrooms")}
              className="border border-zinc-300 text-zinc-600 text-xs font-bold tracking-[0.2em] uppercase px-8 py-3.5 cursor-pointer hover:border-primary hover:text-primary transition-colors"
              style={fieldFont}
            >
              Back
            </button>
            <button
              onClick={() => router.push("/")}
              className="bg-primary hover:bg-primary/90 text-white text-xs font-bold tracking-[0.2em] uppercase px-10 py-3.5 cursor-pointer transition-colors"
              style={fieldFont}
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
