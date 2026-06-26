"use client";

import { useRouter } from "next/navigation";
import { useCreateBooking } from "@/hooks/public/booking";
import { useState } from "react";
import { toast } from "sonner";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";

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
                console.log("booking response:", data);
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
            <h2 className="text-xl font-bold text-primary mb-7 font-serif">
                Guest Information
            </h2>

            {/* NAME */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-secondary">
                        First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                        className="w-full bg-transparent border-b border-primary py-3 text-primary text-sm outline-none hover:bg-foreground transition-colors"
                    />
                    {showError("firstName", firstName) && (
                        <p className="text-red-500 text-xs">First name is required</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-secondary">
                        Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                        className="w-full bg-transparent border-b border-primary py-3 text-primary text-sm outline-none hover:bg-foreground transition-colors"
                    />
                    {showError("lastName", lastName) && (
                        <p className="text-red-500 text-xs">Last name is required</p>
                    )}
                </div>
            </div>

            {/* EMAIL & PHONE */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-secondary">
                        Email <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                        className="w-full bg-transparent border-b border-primary py-3 text-primary text-sm outline-none hover:bg-foreground transition-colors"
                    />
                    {showError("email", email) && (
                        <p className="text-red-500 text-xs">Email is required</p>
                    )}
                    {!isEmailValid && email && (
                        <p className="text-red-500 text-xs">Please enter a valid email</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-secondary">
                        Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, phoneNumber: true }))}
                        className="w-full bg-transparent border-b border-primary py-3 text-primary text-sm outline-none hover:bg-foreground transition-colors"
                    />
                    {touched.phoneNumber && !phoneNumber && (
                        <p className="text-red-500 text-xs">Phone number is required</p>
                    )}
                    {touched.phoneNumber && phoneNumber && !isPhoneValid && (
                        <p className="text-red-500 text-xs">Invalid Nepali phone number</p>
                    )}
                </div>
            </div>

            {/* SPECIAL REQUESTS */}
            <div className="mb-8">
                <label className="text-[10px] uppercase font-bold text-secondary block mb-1.5">
                    Special Requests
                </label>
                <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={3}
                    className="w-full bg-transparent border border-primary/30 focus:border-primary py-3 px-4 text-primary text-sm outline-none hover:bg-foreground transition-colors resize-y"
                />
            </div>

            {/* BUTTONS */}
            <div className="flex justify-between pt-4">
                <button
                    onClick={onBack}
                    className="border border-primary text-primary hover:bg-foreground px-8 py-3 text-xs uppercase tracking-widest transition"
                >
                    Back
                </button>

                <button
                    onClick={handleContinueClick}
                    disabled={isPending}
                    className="bg-secondary text-accent hover:bg-primary/90 px-8 py-3 text-xs uppercase tracking-widest transition disabled:opacity-70"
                >
                    {isPending ? "Saving..." : "Confirm Booking"}
                </button>
            </div>
        </>
    );
}