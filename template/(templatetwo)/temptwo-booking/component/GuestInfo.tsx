"use client";


import { useRouter } from "next/navigation";
import { useCreateBooking } from "@/hooks/public/booking";
import { useState } from "react";
import { toast } from "sonner";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { Inter } from "next/font/google";

const inter = Inter({
    subsets: ["latin"],
});


type GuestInfoProps = {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
    specialRequests: string;

    setFirstName: (val: string) => void;
    setLastName: (val: string) => void;
    setPhoneNumber: (val: string) => void;
    setEmail: (val: string) => void;
    setSpecialRequests: (val: string) => void;

    room: string;
    checkIn: string;
    checkOut: string;
    guests: string;

    onBack: () => void;
    onContinue: () => void;
};

export default function GuestInfo({
    firstName,
    lastName,
    email,
    phoneNumber,
    specialRequests,
    setFirstName,
    setLastName,
    setEmail,
    setPhoneNumber,
    setSpecialRequests,
    room,
    checkIn,
    checkOut,
    guests,
    onBack,
    onContinue,
}: GuestInfoProps) {
    const router = useRouter();
    const { mutate, isPending } = useCreateBooking();
    const { roomData: rooms = [] } = useCommonRoomPageData();

    const [touched, setTouched] = useState({
        firstName: false,
        lastName: false,
        phoneNumber: false,
        email: false,
    });

    const isPhoneValid = /^(\+977)?[9][6-9]\d{8}$/.test(phoneNumber);
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleContinueClick = () => {
        if (!firstName || !lastName || !phoneNumber || !isPhoneValid || !email || !isEmailValid) {
            setTouched({
                firstName: true,
                lastName: true,
                phoneNumber: true,
                email: true,
            });
            return;
        }

        const payload = {
            room_type: Number(room),
            full_name: `${firstName} ${lastName}`,
            email: email,
            phone: phoneNumber,
            check_in: checkIn,
            check_out: checkOut,
            guests: Number(guests),
            special_request: specialRequests,
        };

        mutate(payload, {
            onSuccess: (data) => {
                toast.success("Booking confirmed!");

                const roomData = rooms.find((r: any) => String(r.id) === String(room));
                const roomName = roomData ? `${roomData.name}` : room;

                const checkInDate = new Date(checkIn);
                const checkOutDate = new Date(checkOut);
                const nights = Math.ceil(
                    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
                );


                const params = new URLSearchParams({
                    guestName: `${firstName} ${lastName}`,
                    phone: phoneNumber,
                    room: roomName,
                    checkIn: checkIn,
                    checkOut: checkOut,
                    nights: `${nights} night${nights > 1 ? "s" : ""}`,
                    roomPrice: data.data.total_price ?? "",
                    specialRequests: specialRequests || "None",
                });
                router.push(`/booking/BookingConformation?${params.toString()}`);
            },
            onError: () => {
                
                toast.error("Failed to save guest info");
            },
        });
    };

    const showError = (field: keyof typeof touched, value: string) =>
        touched[field] && !value;

    return (
        <>
            <h2 className="text-2xl md:text-3xl font-light text-accent mb-7"
                style={{
                    fontFamily: "'Cormorant Garamond', serif"
                }}>
                Guest Information
            </h2>

            {/* NAME */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-accent uppercase`}>
                        First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                        placeholder="Enter first name"
                        className="w-full bg-transparent border-b border-accent/30 py-3 text-sm outline-none text-accent placeholder:text-accent/40 rounded-none"
                    />

                    {showError("firstName", firstName) && (
                        <p className="text-red-500 text-xs mt-1">Required</p>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-accent uppercase`}>
                        Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                        placeholder="Enter last name"
                        className="w-full bg-transparent border-b border-accent/30 py-3 text-sm outline-none text-accent placeholder:text-accent/40 rounded-none"
                    />

                    {showError("lastName", lastName) && (
                        <p className="text-red-500 text-xs mt-1">Required</p>
                    )}
                </div>
            </div>

            {/* PHONE & EMAIL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-accent uppercase`}>
                        Phone Number <span className="text-red-500">*</span>
                    </label>

                    <input
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, phoneNumber: true }))}
                        placeholder="Enter phone number"
                        className="w-full bg-transparent border-b border-accent/30 py-3 text-sm outline-none text-accent placeholder:text-accent/40 rounded-none"
                    />

                    {touched.phoneNumber && !phoneNumber && (
                        <p className="text-red-500 text-xs mt-1">Required</p>
                    )}

                    {touched.phoneNumber && phoneNumber && !isPhoneValid && (
                        <p className="text-red-500 text-xs mt-1">Invalid phone format</p>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-accent uppercase`}>
                        Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                        placeholder="Enter email address"
                        className="w-full bg-transparent border-b border-accent/30 py-3 text-sm outline-none text-accent placeholder:text-accent/40 rounded-none"
                    />

                    {showError("email", email) && (
                        <p className="text-red-500 text-xs mt-1">Required</p>
                    )}

                    {touched.email && email && !isEmailValid && (
                        <p className="text-red-500 text-xs mt-1">Invalid email format</p>
                    )}
                </div>
            </div>

            {/* SPECIAL REQUESTS */}
            <div className="flex flex-col gap-1 mb-8">
                <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-accent uppercase`}>
                    Special Requests (Optional)
                </label>
                <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Write your requests..."
                    rows={3}
                    className="w-full bg-transparent border-b border-accent/30 py-3 text-sm outline-none text-accent placeholder:text-accent/40 rounded-none"
                />
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3">
                <button
                    onClick={onBack}
                    className={`${inter.className} bg-transparent border border-accent/30 text-accent px-7 py-3 text-xs uppercase tracking-widest cursor-pointer hover:bg-accent/10 rounded-none`}
                >
                    Back
                </button>

                <button
                    onClick={handleContinueClick}
                    className={`${inter.className} bg-secondary hover:bg-secondary/90 text-white px-7 py-3 text-xs uppercase tracking-widest cursor-pointer rounded-none`}
                >
                    Continue
                </button>
            </div>
        </>
    );
}