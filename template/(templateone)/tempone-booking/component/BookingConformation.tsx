"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import BookingReceiptPrintLayout from "@/components/printer-layout/booking-print";

export default function TempOneBookingConfirmedPage() {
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

    const printRef = useRef<HTMLDivElement | null>(null);
    const handleDownloadReceipt = useReactToPrint({
        contentRef: printRef,
        documentTitle: `Booking Confirmation Receipt-${new Date().toLocaleDateString()}`,
    });

    return (
        <main className="bg-background py-12 px-6">
            <div className="max-w-4xl mx-auto flex flex-col items-center">

                {/* Success Icon */}
                <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mb-8">
                    <CheckCircle className="w-10 h-10 text-primary" strokeWidth={1.5} />
                </div>

                {/* Heading */}
                <h1
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-4xl md:text-5xl font-light text-primary mb-3 text-center"
                >
                    Booking Confirmed
                </h1>
                <p
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-lg text-primary/80 mb-12 text-center max-w-md"
                >
                    Thank you {booking.guestName.split(" ")[0]}! Your reservation is confirmed.
                </p>

                {/* Booking Details Card */}
                <div className="w-full border border-primary/20 overflow-hidden rounded-xl shadow-sm">

                    {/* Card Header */}
                    <div className="bg-primary px-8 py-5">
                        <h2
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-background text-2xl font-light tracking-wide text-center"
                        >
                            Booking Details
                        </h2>
                    </div>

                    {/* Card Body */}
                    <div className="bg-foreground px-8 py-10">

                        {/* Guest Info */}
                        <div className="mb-10">
                            <h3
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className="text-3xl font-light text-background mb-1"
                            >
                                {booking.guestName}
                            </h3>
                            <p className="text-background/70 text-[15px]">
                                {booking.phone}
                            </p>
                        </div>

                        {/* Booking Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8 mb-12">
                            <div>
                                <p className="text-xs uppercase font-bold tracking-widest text-background/60 mb-1">
                                    Room
                                </p>
                                <p className="text-lg text-background font-light">
                                    {booking.room}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs uppercase font-bold tracking-widest text-background/60 mb-1">
                                    Check-In
                                </p>
                                <p className="text-lg text-background font-light">
                                    {booking.checkIn}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs uppercase font-bold tracking-widest text-background/60 mb-1">
                                    Check-Out
                                </p>
                                <p className="text-lg text-background font-light">
                                    {booking.checkOut}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs uppercase font-bold tracking-widest text-background/60 mb-1">
                                    Nights
                                </p>
                                <p className="text-lg text-background font-light">
                                    {booking.nights}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs uppercase font-bold tracking-widest text-background/60 mb-1">
                                    Special Requests
                                </p>
                                <p className="text-lg text-background font-light">
                                    {booking.specialRequests}
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
                            <button
                                onClick={handleDownloadReceipt}
                                className="border border-background text-background hover:bg-background hover:text-background px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all w-full sm:w-auto"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                Download Receipt
                            </button>

                            <Link
                                href="/"
                                className="bg-background hover:bg-background/90 text-background px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all w-full sm:w-auto text-center"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                Back to Home
                            </Link>
                        </div>

                        {/* Hidden Print Layout */}
                        <div style={{ display: "none" }}>
                            <div ref={printRef}>
                                <BookingReceiptPrintLayout booking={booking} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}