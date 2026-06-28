"use client";

import { useState } from "react";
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
    onBack,
    onContinue,
}: GuestInfoProps) {

    const [touched, setTouched] = useState({
        firstName: false,
        lastName: false,
        email: false,
        phoneNumber: false,
    });

    const isPhoneValid = /^\+?\d{8,15}$/.test(phoneNumber);
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleContinueClick = () => {
        if (!firstName || !lastName || !phoneNumber || !isPhoneValid || !isEmailValid) {
            setTouched({
                firstName: true,
                lastName: true,
                email: true,
                phoneNumber: true,
            });
            return;
        }

        onContinue();
    };

    const showError = (field: keyof typeof touched, value: string) =>
        touched[field] && !value;

    return (
        <>
            <h2 className="text-2xl md:text-3xl font-light text-primary mb-7"
                style={{
                    fontFamily: "'Cormorant Garamond', serif"
                }}>
                Guest Information
            </h2>

            {/* NAME */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
                        First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, firstName: true }))}
                        placeholder="Enter first name"
                        className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
                    />

                    {showError("firstName", firstName) && (
                        <p className="text-red-500 text-xs mt-1">Required</p>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
                        Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, lastName: true }))}
                        placeholder="Enter last name"
                        className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
                    />

                    {showError("lastName", lastName) && (
                        <p className="text-red-500 text-xs mt-1">Required</p>
                    )}
                </div>
            </div>

            {/* PHONE & EMAIL */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
                        Phone Number <span className="text-red-500">*</span>
                    </label>

                    <input
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, phoneNumber: true }))}
                        placeholder="Enter phone number"
                        className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
                    />

                    {touched.phoneNumber && !phoneNumber && (
                        <p className="text-red-500 text-xs mt-1">Required</p>
                    )}

                    {touched.phoneNumber && phoneNumber && !isPhoneValid && (
                        <p className="text-red-500 text-xs mt-1">Invalid phone format</p>
                    )}
                </div>

                <div className="flex flex-col gap-1">
                    <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
                        Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                        placeholder="Enter email address"
                        className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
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
                <label className={`${inter.className} text-[11px] tracking-[0.18em] font-medium text-primary/70 uppercase`}>
                    Special Requests (Optional)
                </label>
                <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Write your requests..."
                    rows={3}
                    className="w-full bg-transparent border-b border-primary/30 py-3 text-sm outline-none text-primary placeholder:text-primary/40 rounded-none"
                />
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3">
                <button
                    onClick={onBack}
                    className={`${inter.className} bg-transparent border border-primary/30 text-primary px-7 py-3 text-xs uppercase tracking-widest cursor-pointer hover:bg-primary/10 rounded-none`}
                >
                    Back
                </button>

                <button
                    onClick={handleContinueClick}
                    className={`${inter.className} bg-primary hover:bg-primary/90 text-accent px-7 py-3 text-xs uppercase tracking-widest cursor-pointer rounded-none`}
                >
                    Continue
                </button>
            </div>
        </>
    );
}