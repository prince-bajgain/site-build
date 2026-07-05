"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle } from "lucide-react";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";
import BookingReceiptPrintLayout from "@/components/printer-layout/booking-print";


export default function TempNineBookingConfirmedPage() {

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
        <main className="bg-[#FDFDFD] min-h-screen py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* ─── Success Icon ─── */}
                <div className="w-20 h-20 rounded-full bg-[#F5E9C8] flex items-center justify-center mb-7">
                    <CheckCircle className="w-9 h-9 text-foreground" strokeWidth={1.5} />
                </div>

                {/* ─── Heading ─── */}
                <h1
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    className="text-4xl md:text-5xl font-light text-[#0D243A] mb-3 text-center"
                >
                    Booking Confirmed
                </h1>
                <p className="text-[16px] font-light text-[#0D243A] mb-10 text-center"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Thank you {booking.guestName.split(" ")[0]} ! Your reservation is confirmed
                </p>

                {/* ─── Booking Details Card ─── */}
                <div className="w-max-7xl border border-foreground/30 overflow-hidden">

                    {/* Card Header */}
                    <div className="bg-foreground px-12 py-4">
                        <h2
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-[#FDFDFD] text-[20px] font-light tracking-wide text-center"
                        >
                            Booking Details
                        </h2>
                    </div>

                    {/* Card Body */}
                    <div className="bg-[#FBF5E8] px-7 py-8 ">

                        {/* Guest Name + Phone */}
                        <div className="mb-7">
                            <h3
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className="text-2xl font-light text-[#0D243A] mb-1"
                            >
                                {booking.guestName}
                            </h3>
                            <p style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className="text-[14px] font-light text-foreground">{booking.phone}
                            </p>
                        </div>

                        {/* Details Grid Row 1 */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 mb-7">
                            <div>
                                <p className="text-[14px] font-bold  uppercase text-[#0D243A] mb-0"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    Room
                                </p>
                                <p
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-[16px] font-light text-foreground"
                                >
                                    {booking.room}
                                </p>
                            </div>
                            <div>
                                <p className="text-[13px] font-bold  uppercase text-[#0D243A] mb-0"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    Check-In Date
                                </p>
                                <p
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-[14px] font-light text-foreground"
                                >
                                    {booking.checkIn}
                                </p>
                            </div>
                            <div>
                                <p className="text-[13px] font-bold uppercase text-[#0D243A] mb-0"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    Check-Out Date
                                </p>
                                <p
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-[14px] font-light text-foreground"
                                >
                                    {booking.checkOut}
                                </p>
                            </div>
                        </div>

                        {/* Details Grid Row 2 */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 mb-10">
                            <div>
                                <p className="text-[14px] font-bold uppercase text-[#0D243A] mb-0"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    Nights
                                </p>
                                <p
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-[14px] font-light text-foreground"
                                >
                                    {booking.nights}
                                </p>
                            </div>
                            {/* <div>
                                <p className="text-[14px] font-bold uppercase text-[#0D243A] mb-0"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    Room Price
                                </p>
                                <p
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-[14px] font-light text-foreground"
                                >
                                    Rs. {booking.roomPrice}
                                </p>
                            </div> */}
                            <div>
                                <p className="text-[14px] font-bold uppercase text-[#0D243A] mb-0"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                    Special Requests
                                </p>
                                <p
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-[14px] font-light text-foreground"
                                >
                                    {booking.specialRequests}
                                </p>
                            </div>
                        </div>

                        {/* ─── Action Buttons ─── */}
                        <div className="flex items-center justify-end gap-4 flex-wrap">
                            <button
                                onClick={handleDownloadReceipt}
                                className="border border-foreground text-foreground hover:bg-foreground hover:text-white text-[11px] font-bold tracking-[0.18em] uppercase px-4 py-2.5 transition-all duration-200 cursor-pointer"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                Download Receipt
                            </button>
                            <Link
                                href="/"
                                className="bg-foreground hover:bg-[#9a7c24] text-white text-[11px] font-bold tracking-[0.18em] uppercase px-4 py-2.5 transition-all duration-200"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                Back to Home
                            </Link>
                        </div>

                        {/* Printable layout */}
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