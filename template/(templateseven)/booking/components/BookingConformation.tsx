"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Check } from "lucide-react";
import dynamic from "next/dynamic";

const DownloadReceiptButton = dynamic(
  () => import("./DownloadReceiptButton"),
  { ssr: false, loading: () => null }
);

export default function TempSevenBookingConfirmedPage() {
  const router = useRouter();
  const sp = useSearchParams();

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  const booking = {
    guestName: sp.get("guestName") ?? "Guest",
    phone: sp.get("phone") ?? "",
    room: sp.get("room") ?? "",
    checkIn: sp.get("checkIn") ?? "",
    checkOut: sp.get("checkOut") ?? "",
    nights: sp.get("nights") ?? "",
    roomPrice: sp.get("roomPrice") ?? "",
    specialRequests: sp.get("specialRequests") ?? "None",
    hotelName: sp.get("hotelName") ?? "Hotel",
  };

  return (
    <main className="container bg-white min-h-screen pt-24 py-16 flex flex-col items-center" style={fontStyle}>
      
      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6 shadow-sm">
        <Check className="w-6 h-6 text-white" strokeWidth={3} />
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-accent tracking-tight mb-2 text-center" style={fontStyle}>
        Booking Confirmed
      </h1>
      <p className="text-sm text-accent/50 mb-10 text-center max-w-md" style={fontStyle}>
        Thank you {booking.guestName.split(" ")[0]}! Your reservation is confirmed
      </p>

      <div className="w-full max-w-2xl border border-accent/10 bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] overflow-hidden">
        {/* Card Header */}
        <div className="bg-secondary px-6 md:px-8 py-4 rounded-t-2xl">
          <h2 className="text-white text-base md:text-lg font-semibold tracking-wide" style={fontStyle}>
            Booking Details
          </h2>
        </div>

        {/* Card Body */}
        <div className="p-6 md:p-8">
          
          {/* Guest Name & Phone */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-accent" style={fontStyle}>
              {booking.guestName}
            </h3>
            <p className="text-sm text-accent/40 font-medium mt-0.5" style={fontStyle}>
              {booking.phone}
            </p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-accent/10">
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-accent/40 mb-1" style={fontStyle}>
                Room
              </p>
              <p className="text-sm font-semibold text-accent" style={fontStyle}>
                {booking.room}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-accent/40 mb-1" style={fontStyle}>
                Check-In Date
              </p>
              <p className="text-sm font-semibold text-accent" style={fontStyle}>
                {booking.checkIn}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-accent/40 mb-1" style={fontStyle}>
                Check-Out Date
              </p>
              <p className="text-sm font-semibold text-accent" style={fontStyle}>
                {booking.checkOut}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-accent/40 mb-1" style={fontStyle}>
                Nights
              </p>
              <p className="text-sm font-semibold text-accent" style={fontStyle}>
                {booking.nights}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-accent/40 mb-1" style={fontStyle}>
                Room Price
              </p>
              <p className="text-sm font-semibold text-accent" style={fontStyle}>
                Rs {booking.roomPrice}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase text-accent/40 mb-1" style={fontStyle}>
                Special Requests
              </p>
              <p className="text-sm font-semibold text-accent break-words" style={fontStyle}>
                {booking.specialRequests}
              </p>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 mt-8 pt-6 border-t border-accent/10">
            <DownloadReceiptButton
              guestName={booking.guestName}
              phone={booking.phone}
              room={booking.room}
              checkIn={booking.checkIn}
              checkOut={booking.checkOut}
              nights={booking.nights}
              roomPrice={booking.roomPrice}
              specialRequests={booking.specialRequests}
              fontStyle={fontStyle}
            />
            <button
              onClick={() => router.push("/")}
              className="w-full sm:w-auto bg-secondary text-white text-sm font-bold tracking-wide uppercase px-10 py-3.5 rounded-lg cursor-pointer hover:opacity-95 transition-all text-center"
              style={fontStyle}
            >
              Back to Home
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}
