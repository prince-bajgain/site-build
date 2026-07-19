"use client";

import { useRouter } from "next/navigation";
import { useCreateBooking } from "@/hooks/public/booking";
import { useState } from "react";
import { toast } from "sonner";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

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

type FieldErrors = {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    email?: string;
};

function FieldError({ message }: { message?: string }) {
    if (!message) return null;
    return <p className="text-red-500 text-xs mt-1">{message}</p>;
}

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

    const [errors, setErrors] = useState<FieldErrors>({});

    const clearFieldError = (field: keyof FieldErrors) =>
        setErrors((prev) => ({ ...prev, [field]: undefined }));

    const validate = (): boolean => {
        const newErrors: FieldErrors = {};

        if (!firstName.trim())
            newErrors.firstName = "First name is required.";

        if (!lastName.trim())
            newErrors.lastName = "Last name is required.";

        if (!phoneNumber.trim()) {
            newErrors.phoneNumber = "Phone number is required.";
        } else if (!/^\+?[1-9]\d{7,14}$/.test(phoneNumber.replace(/[\s-]/g, ""))) {
            newErrors.phoneNumber = "Enter a valid phone number, with country code for international numbers (e.g. +14155552671).";
        }

        if (!email.trim()) {
            newErrors.email = "Email address is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Enter a valid email address (e.g. name@example.com).";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleContinueClick = () => {
        if (!validate()) return;

        const payload = {
            room_type: Number(room),
            full_name: `${firstName} ${lastName}`,
            email,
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
                    checkIn,
                    checkOut,
                    nights: `${nights} night${nights > 1 ? "s" : ""}`,
                    roomPrice: data.data.total_price ?? "",
                    specialRequests: specialRequests || "None",
                });

                router.push(`/booking/BookingConformation?${params.toString()}`);
            },
            onError: (error: any) => {
                const data = error?.response?.data;

                if (data && typeof data === "object") {
                    const serverErrors: FieldErrors = {};
                    if (data.email) serverErrors.email = "Enter a valid email address (e.g. name@example.com).";
                    if (data.phone) serverErrors.phoneNumber = "Enter a valid phone number.";
                    if (data.full_name) serverErrors.firstName = "Full name is invalid.";

                    if (Object.keys(serverErrors).length > 0) {
                        setErrors((prev) => ({ ...prev, ...serverErrors }));
                    } else {
                        toast.error(error?.response?.data?.message || error?.message || "Failed to save guest info. Please try again.");
                    }
                } else {
                    toast.error(error?.message || "Failed to save guest info. Please try again.");
                }
            },
        });
    };

    const inputClass = (field: keyof FieldErrors) =>
        `w-full bg-transparent border-b py-3 text-sm outline-none text-accent placeholder:text-accent/40 rounded-none ${
            errors[field] ? "border-red-400" : "border-accent/30"
        }`;

    return (
        <>
            <h2
                className="text-2xl md:text-3xl font-light text-accent mb-7"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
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
                        onChange={(e) => { setFirstName(e.target.value); clearFieldError("firstName"); }}
                        placeholder="Enter first name"
                        className={inputClass("firstName")}
                    />
                    <FieldError message={errors.firstName} />
                </div>

                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-accent uppercase`}>
                        Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={lastName}
                        onChange={(e) => { setLastName(e.target.value); clearFieldError("lastName"); }}
                        placeholder="Enter last name"
                        className={inputClass("lastName")}
                    />
                    <FieldError message={errors.lastName} />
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
                        onChange={(e) => { setPhoneNumber(e.target.value); clearFieldError("phoneNumber"); }}
                        placeholder="e.g. +977 9812345678 or +1 4155552671"
                        className={inputClass("phoneNumber")}
                    />
                    <FieldError message={errors.phoneNumber} />
                </div>

                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-accent uppercase`}>
                        Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); clearFieldError("email"); }}
                        placeholder="Enter email address"
                        className={inputClass("email")}
                    />
                    <FieldError message={errors.email} />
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
                    disabled={isPending}
                    className={`${inter.className} bg-secondary hover:bg-secondary/90 text-white px-7 py-3 text-xs uppercase tracking-widest cursor-pointer rounded-none disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                    {isPending ? "Booking..." : "Continue"}
                </button>
            </div>
        </>
    );
}