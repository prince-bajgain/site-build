"use client";

import { useAppSelector } from "@/store/hooks";

type BookingPrintLayoutProps = {
    booking: {
        guestName: string;
        phone: string;
        room: string;
        checkIn: string;
        checkOut: string;
        nights: string;
        roomPrice: string;
        specialRequests: string;
    };
};

export default function BookingReceiptPrintLayout({
    booking,
}: BookingPrintLayoutProps) {

    const { header_and_hero } = useAppSelector(
        (state) => state.websiteContent,
    );

    return (
        <div className="bg-white p-6 text-sm text-gray-900">
            {/* Header */}
            <header className="mb-6 border-b border-gray-200 pb-4">
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-[#15395B]">
                            {header_and_hero?.title}
                        </h1>
                        <p className="text-gray-500 text-xs">
                            Booking Confirmation Receipt
                        </p>
                    </div>

                    <div className="text-right text-xs text-gray-500">
                        <div>Printed on</div>
                        <div>{new Date().toLocaleString()}</div>
                    </div>
                </div>
            </header>

            {/* Guest Information */}
            <section className="mb-5 rounded border border-gray-200 p-4">
                <h2 className="mb-3 text-sm font-semibold text-[#15395B]">
                    Guest Information
                </h2>

                <div className="grid grid-cols-2 gap-y-2">
                    <div>
                        <span className="font-medium">Guest Name: </span>
                        {booking.guestName}
                    </div>

                    <div>
                        <span className="font-medium">Phone: </span>
                        {booking.phone}
                    </div>
                </div>
            </section>

            {/* Reservation Details */}
            <section className="mb-5 rounded border border-gray-200 p-4">
                <h2 className="mb-3 text-sm font-semibold text-[#15395B]">
                    Reservation Details
                </h2>

                <div className="grid grid-cols-2 gap-y-2">
                    <div>
                        <span className="font-medium">Room Type: </span>
                        {booking.room}
                    </div>

                    <div>
                        <span className="font-medium">Nights: </span>
                        {booking.nights}
                    </div>

                    <div>
                        <span className="font-medium">Check-In: </span>
                        {booking.checkIn}
                    </div>

                    <div>
                        <span className="font-medium">Check-Out: </span>
                        {booking.checkOut}
                    </div>

                    {/* <div>
                        <span className="font-medium">Room Price: </span>
                        Rs. {booking.roomPrice}
                    </div> */}
                </div>
            </section>

            {/* Special Request */}
            <section className="rounded border border-gray-200 p-4">
                <h2 className="mb-3 text-sm font-semibold text-[#15395B]">
                    Special Requests
                </h2>

                <p className="text-gray-700">
                    {booking.specialRequests || "None"}
                </p>
            </section>

            {/* Footer */}
            <footer className="mt-8 border-t border-gray-200 pt-4 text-center text-xs text-gray-500">
                <p>Thank you for choosing {header_and_hero?.title}.</p>
                <p>We look forward to welcoming you.</p>
            </footer>
        </div>
    );
}