"use client";

import { useCreateBooking } from "@/hooks/public/booking";
import { useState } from "react";
import { toast } from "sonner";
import { Inter } from "next/font/google";

const inter = Inter({
    subsets: ["latin"],
});


type GuestInfoProps = {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    specialRequests: string;

    setFirstName: (val: string) => void;
    setLastName: (val: string) => void;
    setPhoneNumber: (val: string) => void;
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
    phoneNumber,
    specialRequests,
    setFirstName,
    setLastName,
    setPhoneNumber,
    setSpecialRequests,
    room,
    checkIn,
    checkOut,
    guests,
    onBack,
    onContinue,
}: GuestInfoProps) {

    const { mutate, isPending } = useCreateBooking();

    const [touched, setTouched] = useState({
        firstName: false,
        lastName: false,
        phoneNumber: false,
    });

    const isPhoneValid = /^(\+977)?[9][6-9]\d{8}$/.test(phoneNumber);

    const handleContinueClick = () => {
        // validation
        if (!firstName || !lastName || !phoneNumber || !isPhoneValid) {
            setTouched({
                firstName: true,
                lastName: true,
                phoneNumber: true,
            });
            return;
        }

        // 🔥 CREATE PARTIAL BOOKING IN API
        const payload = {
            room: Number(room),
            full_name: `${firstName} ${lastName}`,
            email: "guest@example.com",
            phone: phoneNumber,
            check_in: checkIn,
            check_out: checkOut,
            guests: Number(guests),
        };

        mutate(payload, {
            onSuccess: () => {
                toast.success("Guest info saved successfully!");
                onContinue();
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
            <h2 className="text-xl md:text-2xl font-bold mb-7 ]"
                style={{
                    fontFamily: "'Cormorant Garamond', serif"
                }}>
                Guest Information
            </h2>

            {/* NAME */}
            <div className="grid grid-cols-2 gap-6 mb-6">

                <div className="flex flex-col gap-1.5">
                    <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground uppercase`}>
                        First Name
                    </label>
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                        className="w-full bg-transparent border-b border-[#463F37] py-2 text-sm outline-none"
                    />

                    {showError("firstName", firstName) && (
                        <p className="text-red-500 text-xs">Required</p>
                    )}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground uppercase`}>
                        Last Name
                    </label>
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                        className="w-full bg-transparent border-b border-[#463F37] py-2 text-sm outline-none"
                    />

                    {showError("lastName", lastName) && (
                        <p className="text-red-500 text-xs">Required</p>
                    )}
                </div>
            </div>

            {/* PHONE */}
            <div className="grid grid-cols-2 gap-6 mb-6">

                <div className="flex flex-col gap-1.5">
                    <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground uppercase `}>
                        Phone Number
                    </label>

                    <input
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, phoneNumber: true }))}
                        className="w-full bg-transparent border-b border-foreground py-2 text-sm outline-none"
                    />

                    {touched.phoneNumber && !phoneNumber && (
                        <p className="text-red-500 text-xs">Required</p>
                    )}

                    {touched.phoneNumber && phoneNumber && !isPhoneValid && (
                        <p className="text-red-500 text-xs">Invalid phone</p>
                    )}
                </div>

                <div>
                    <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground uppercase`}>
                        Special Requests
                    </label>
                    <textarea
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        className="w-full bg-transparent border-b border-foreground py-2 text-sm outline-none"
                    />
                </div>
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-4">

                <button
                    onClick={onBack}
                    className={`${inter.className}  text-foreground border border-foreground px-7 py-2.5 text-xs uppercase tracking-widest cursor-pointer`}
                >
                    Back
                </button>

                <button
                    onClick={handleContinueClick}
                    disabled={isPending}
                    className={`${inter.className} bg-foreground text-background px-7 py-2.5 text-xs uppercase tracking-widest cursor-pointer`}
                >
                    {isPending ? "Saving..." : "Continue"}
                </button>
            </div>
        </>
    );
}