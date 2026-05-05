"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useCreateBooking } from "@/hooks/public/booking";
import Guest_Info from "./component/Guest_Info";
import Payment_Info from "./component/Payment_Info";
import Image from "next/image";
import { showAppToast } from "@/components/common/toaster";

const steps = ["Room Details", "Guest Info", "Payment"];

type Step1Errors = {
    checkIn?: string;
    checkOut?: string;
    room?: string;
    guests?: string;
};

type Step2Errors = {
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
};

function FieldError({ message }: { message?: string }) {
    if (!message) return null;
    return <p className="text-xs text-red-500 mt-1">{message}</p>;
}

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(0);

    // Step 1 data
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [room, setRoom] = useState("");
    const [guests, setGuests] = useState("");

    // Step 2 data
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [specialRequests, setSpecialRequests] = useState("");

    // Errors
    const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
    const [step2Errors, setStep2Errors] = useState<Step2Errors>({});

    const today = new Date().toISOString().split("T")[0];
    const { mutate, isPending } = useCreateBooking();

    const clearStep1Error = (field: keyof Step1Errors) =>
        setStep1Errors((prev) => ({ ...prev, [field]: undefined }));

    const clearStep2Error = (field: keyof Step2Errors) =>
        setStep2Errors((prev) => ({ ...prev, [field]: undefined }));

    const validateStep1 = (): boolean => {
        const errors: Step1Errors = {};
        if (!checkIn) errors.checkIn = "Check-in date is required.";
        if (!checkOut) errors.checkOut = "Check-out date is required.";
        else if (checkIn && checkOut <= checkIn)
            errors.checkOut = "Check-out must be after check-in.";
        if (!room) errors.room = "Please select a room.";
        if (!guests) errors.guests = "Please select number of guests.";
        setStep1Errors(errors);
        return Object.keys(errors).length === 0;
    };

    const validateStep2 = (): boolean => {
        const errors: Step2Errors = {};
        if (!firstName.trim()) errors.firstName = "First name is required.";
        if (!lastName.trim()) errors.lastName = "Last name is required.";
        if (!phoneNumber.trim()) errors.phoneNumber = "Phone number is required.";
        setStep2Errors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleContinue = () => {
        if (currentStep === 0 && !validateStep1()) return;
        if (currentStep === 1 && !validateStep2()) return;
        if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
    };

    const handleBack = () => {
        if (currentStep > 0) setCurrentStep(currentStep - 1);
    };

    const handleSubmit = () => {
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
                showAppToast({ title: "Booking Confirmed", subtitle: "Your booking was submitted successfully!" });
                setCurrentStep(0);
                setCheckIn(""); setCheckOut(""); setRoom(""); setGuests("");
                setFirstName(""); setLastName(""); setPhoneNumber(""); setSpecialRequests("");
                setStep1Errors({}); setStep2Errors({});
            },
            onError: () => {
                showAppToast({ title: "Error", subtitle: "Booking failed. Please try again." });
            },
        });
    };

    const borderClass = (hasError: boolean) =>
        `w-full bg-transparent border border-neutral-4 px-4 py-2 text-sm outline-none ${hasError ? "border-red-400" : "border-neutral-4"}`;

    return (
        <div>
            {/* Hero Section */}
            <section className="relative h-[340px] md:h-[400px] lg:h-[440px] overflow-hidden">
                <Image
                    src="/public/about-banner.png"
                    alt="Contact Us — Easy Stay Hotel"
                    fill
                    priority
                    className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-black/35 z-10" />
                <div className="absolute inset-0 z-20 flex items-center justify-center px-6 lg:px-16">
                    <h1 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold drop-shadow-lg font-gill-sans text-center">
                      Book Your Stay
                    </h1>
                </div>
            </section>

            <div className="bg-[#FBF0E7] min-h-screen py-10 px-4 font-serif">

                {/* Step Indicator */}
                <div className="flex items-center justify-center mb-10">
                    {steps.map((label, i) => (
                        <div key={i} className="flex items-center">
                            <div className="flex flex-col items-center gap-1.5">
                                <div
                                    className={`w-10 h-10 rounded-full border flex items-center justify-center text-sm
                    ${i === currentStep
                                            ? "bg-[#CC5E19] text-neutral-1 border-[#CC5E19]"
                                            : "border-[#CC5E19] text-neutral-11"
                                        }`}
                                >
                                    {i + 1}
                                </div>
                                <span className="text-[10px] tracking-widest text-neutral-11 uppercase">
                                    {label}
                                </span>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="w-20 h-px bg-neutral-11 mb-5" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Card */}
                <div className="max-w-2xl mx-auto bg-neutral-1 rounded-sm p-10">

                    {/* STEP 1 */}
                    {currentStep === 0 && (
                        <>
                            <h2 className="text-xl font-bold mb-7 text-neutral-11 font-playfair">Room Details</h2>

                            <div className="grid grid-cols-2 gap-6 mb-6">

                                {/* Check-in */}
                                <div>
                                    <label className="text-[10px] uppercase text-neutral-11 font-bold">
                                        Check-in Date <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type={checkIn ? "date" : "text"}
                                        placeholder="Select check-in date"
                                        value={checkIn}
                                        min={today}
                                        onFocus={(e) => (e.target.type = "date")}
                                        onBlur={(e) => !checkIn && (e.target.type = "text")}
                                        onChange={(e) => { setCheckIn(e.target.value); clearStep1Error("checkIn"); }}
                                        className={borderClass(!!step1Errors.checkIn)}
                                    />
                                    <FieldError message={step1Errors.checkIn} />
                                </div>

                                {/* Check-out */}
                                <div>
                                    <label className="text-[10px] uppercase text-neutral-11 font-bold">
                                        Check-out Date <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type={checkOut ? "date" : "text"}
                                        placeholder="Select check-out date"
                                        value={checkOut}
                                        min={checkIn || today}
                                        onFocus={(e) => (e.target.type = "date")}
                                        onBlur={(e) => !checkOut && (e.target.type = "text")}
                                        onChange={(e) => { setCheckOut(e.target.value); clearStep1Error("checkOut"); }}
                                        className={borderClass(!!step1Errors.checkOut)}
                                    />
                                    <FieldError message={step1Errors.checkOut} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mb-8">

                                {/* Room */}
                                <div>
                                    <label className="text-[10px] uppercase text-neutral-11 font-bold">
                                        Room <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={room}
                                            onChange={(e) => { setRoom(e.target.value); clearStep1Error("room"); }}
                                            className={`${borderClass(!!step1Errors.room)} appearance-none`}
                                        >
                                            <option value="" disabled>Select Room No.</option>
                                            <option value="1">Room No. 1</option>
                                            <option value="2">Room No. 2</option>
                                            <option value="3">Room No. 3</option>
                                        </select>
                                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-11" />
                                    </div>
                                    <FieldError message={step1Errors.room} />
                                </div>

                                {/* Guests */}
                                <div>
                                    <label className="text-[10px] uppercase text-neutral-11 font-bold">
                                        No of Guests <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={guests}
                                            onChange={(e) => { setGuests(e.target.value); clearStep1Error("guests"); }}
                                            className={`${borderClass(!!step1Errors.guests)} appearance-none`}
                                        >
                                            <option value="" disabled>Select Guests</option>
                                            <option value="1">1 Guest</option>
                                            <option value="2">2 Guests</option>
                                            <option value="3">3 Guests</option>
                                        </select>
                                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-11" />
                                    </div>
                                    <FieldError message={step1Errors.guests} />
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={handleContinue}
                                    className="bg-[#D4680A] cursor-pointer text-neutral-1 px-8 py-3 text-xs uppercase font-gill-sans tracking-widest rounded-full"
                                >
                                    Continue
                                </button>
                            </div>
                        </>
                    )}

                    {/* STEP 2 */}
                    {currentStep === 1 && (
                        <Guest_Info
                            firstName={firstName}
                            lastName={lastName}
                            phoneNumber={phoneNumber}
                            specialRequests={specialRequests}
                            setFirstName={(val) => { setFirstName(val); clearStep2Error("firstName"); }}
                            setLastName={(val) => { setLastName(val); clearStep2Error("lastName"); }}
                            setPhoneNumber={(val) => { setPhoneNumber(val); clearStep2Error("phoneNumber"); }}
                            setSpecialRequests={setSpecialRequests}
                            onBack={handleBack}
                            onContinue={handleContinue}
                            room={room}
                            checkIn={checkIn}
                            checkOut={checkOut}
                            guests={guests}
                        />
                    )}

                    {/* STEP 3 */}
                    {currentStep === 2 && (
                        <Payment_Info
                            data={{}}
                            onBack={handleBack}
                            onSubmit={handleSubmit}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}