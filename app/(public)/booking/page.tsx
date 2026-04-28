"use client";

import PageBanner from "@/components/(public)/PageBanner";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import GuestInfo from "./_component/GuestInfo";
import PaymentInfo from "./_component/PaymentInfo";
import { useCreateBooking } from "@/hooks/public/booking";


const steps = ["Room Details", "Guest Info", "Payment"];

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(0);

    // Step 1 data
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [room, setRoom] = useState("");
    const [guests, setGuests] = useState("");

    // Guest Information (not used in API yet)
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [specialRequests, setSpecialRequests] = useState("");

    const today = new Date().toISOString().split("T")[0];


    const { mutate, isPending } = useCreateBooking();

    const handleContinue = () => {
        if (currentStep === 0) {
            if (!checkIn) return toast.error("Check-in date is required");
            if (!checkOut) return toast.error("Check-out date is required");
            if (!room) return toast.error("Please select a room");
            if (!guests) return toast.error("Please select number of guests");
        }

        if (currentStep === 1) {
            if (!firstName) return toast.error("First name is required");
            if (!lastName) return toast.error("Last name is required");
            if (!phoneNumber) return toast.error("Phone number is required");
        }

        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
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
                toast.success("Booking submitted successfully!");
                setCurrentStep(0);
                setCheckIn("");
                setCheckOut("");
                setRoom("");
                setGuests("");
                setFirstName("");
                setLastName("");
                setPhoneNumber("");
                setSpecialRequests("");
            },
            onError: () => {
                toast.error("Booking failed. Please try again.");
            },
        });
    };

    return (
        <div>
            {/* Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Book Your Stay"
                name=""
            />

            <div className="bg-white min-h-screen py-10 px-4 font-serif">

                {/* Step Indicator */}
                <div className="flex items-center justify-center mb-10">
                    {steps.map((label, i) => (
                        <div key={i} className="flex items-center">
                            <div className="flex flex-col items-center gap-1.5">
                                <div
                                    className={`w-10 h-10 border flex items-center justify-center text-sm
                                    ${i === currentStep
                                            ? "bg-[#AB800A] text-white border-[#AB800A]"
                                            : "border-[#AB800A] text-[#AB800A]"
                                        }`}
                                >
                                    {i + 1}
                                </div>
                                <span className="text-[10px] tracking-widest font-bold text-[#AB800A] uppercase">
                                    {label}
                                </span>
                            </div>

                            {i < steps.length - 1 && (
                                <div className="w-20 h-px bg-[#AB800A] mb-5" />
                            )}
                        </div>
                    ))}
                </div>

                {/* Card */}
                <div className="max-w-2xl mx-auto bg-[#FAF5E7] border border-[#e0d9b5] p-10">

                    {/* STEP 1 */}
                    {currentStep === 0 && (
                        <>
                            <h2 className="text-xl font-bold mb-7">Room Details</h2>

                            <div className="grid grid-cols-2 gap-6 mb-6">

                                {/* Check-in */}
                                <div>
                                    <label className="text-[10px] uppercase text-[#AB800A] font-bold">
                                        Check-in Date <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type={checkIn ? "date" : "text"}
                                        placeholder="Select check-in date"
                                        required
                                        value={checkIn}
                                        min={today}
                                        onFocus={(e) => (e.target.type = "date")}
                                        onBlur={(e) => !checkIn && (e.target.type = "text")}
                                        onChange={(e) => setCheckIn(e.target.value)}
                                        className="w-full bg-transparent border-b border-[#AB800A] py-2 text-sm outline-none"
                                    />
                                </div>

                                {/* Check-out */}
                                <div>
                                    <label className="text-[10px] uppercase text-[#AB800A] font-bold">
                                        Check-out Date <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type={checkOut ? "date" : "text"}
                                        placeholder="Select check-out date"
                                        required
                                        value={checkOut}
                                        min={checkIn || today}
                                        onFocus={(e) => (e.target.type = "date")}
                                        onBlur={(e) => !checkOut && (e.target.type = "text")}
                                        onChange={(e) => setCheckOut(e.target.value)}
                                        className="w-full bg-transparent border-b border-[#AB800A] py-2 text-sm outline-none"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6 mb-8">

                                {/* Room */}
                                <div>
                                    <label className="text-[10px] uppercase text-[#AB800A] font-bold">
                                        Room <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={room}
                                            onChange={(e) => setRoom(e.target.value)}
                                            required
                                            className="w-full bg-transparent border-b border-[#AB800A] py-2 text-sm appearance-none"
                                        >
                                            <option value="" disabled>
                                                Select Room No.
                                            </option>

                                            <option value="1">Room No. 1</option>
                                            <option value="2">Room No. 2</option>
                                            <option value="3">Room No. 3</option>
                                        </select>

                                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#AB800A]" />
                                    </div>
                                </div>

                                {/* Guests */}
                                <div>
                                    <label className="text-[10px] uppercase text-[#AB800A] font-bold">
                                        No of Guests <span className="text-red-500">*</span>
                                    </label>
                                    <div className="relative">
                                        <select
                                            value={guests}
                                            onChange={(e) => setGuests(e.target.value)}
                                            required
                                            className="w-full bg-transparent border-b border-[#AB800A] py-2 text-sm appearance-none"
                                        >
                                            <option value="" disabled>Select Guests</option>
                                            <option value="1">1 Guest</option>
                                            <option value="2">2 Guests</option>
                                            <option value="3">3 Guests</option>
                                        </select>
                                        <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-[#AB800A]" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    onClick={handleContinue}
                                    className="bg-[#C9960C] text-white px-7 py-2 text-xs uppercase tracking-widest"
                                >
                                    Continue
                                </button>
                            </div>
                        </>
                    )}

                    {/* STEP 2 */}
                    {currentStep === 1 && (
                        <GuestInfo
                            firstName={firstName}
                            lastName={lastName}
                            phoneNumber={phoneNumber}
                            specialRequests={specialRequests}
                            setFirstName={setFirstName}
                            setLastName={setLastName}
                            setPhoneNumber={setPhoneNumber}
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
                        <PaymentInfo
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