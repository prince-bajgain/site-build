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
        // validation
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
                    specialRequests: specialRequests,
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
            <h2 className="text-xl font-bold text-foreground mb-7 font-serif">
                Guest Information
            </h2>

            {/* NAME */}
            <div className="grid grid-cols-2 gap-6 mb-6">

                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-primary">
                        First Name
                    </label>
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                        className="border-b border-primary py-2 text-sm outline-none"
                    />
                    {showError("firstName", firstName) && (
                        <p className="text-red-500 text-xs">Required</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-primary">
                        Last Name
                    </label>
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                        className="border-b border-primary py-2 text-sm outline-none"
                    />
                    {showError("lastName", lastName) && (
                        <p className="text-red-500 text-xs">Required</p>
                    )}
                </div>
            </div>

            {/* EMAIL & PHONE */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-primary">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                        className="border-b border-primary py-2 text-sm outline-none"
                    />
                    {showError("email", email) && (
                        <p className="text-red-500 text-xs">Required</p>
                    )}
                    {!isEmailValid && email && (
                        <p className="text-red-500 text-xs">Invalid email</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-primary">
                        Phone Number
                    </label>

                    <input
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, phoneNumber: true }))}
                        className="border-b border-primary py-2 text-sm outline-none"
                    />

                    {touched.phoneNumber && !phoneNumber && (
                        <p className="text-red-500 text-xs">Required</p>
                    )}

                    {touched.phoneNumber && phoneNumber && !isPhoneValid && (
                        <p className="text-red-500 text-xs">Invalid phone</p>
                    )}
                </div>


            </div>

            {/* SPECIAL REQUESTS */}
            <div className="mb-6">
                <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase font-bold text-primary">
                        Special Requests
                    </label>
                    <textarea
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        rows={1}
                        className="w-full border-b border-primary py-2 text-sm outline-none resize-none block"
                    />
                </div>
            </div>

            {/* BUTTONS */}
            <div className="flex justify-between">

                <button
                    onClick={onBack}
                    className="border border-primary text-primary px-7 py-2 text-xs"
                >
                    Back
                </button>

                <button
                    onClick={handleContinueClick}
                    disabled={isPending}
                    className="bg-primary text-background px-7 py-2 text-xs cursor-pointer"
                >
                    {isPending ? "Saving..." : "Continue"}
                </button>
            </div>
        </>
    );
}