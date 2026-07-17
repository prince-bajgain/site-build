"use client";

import PageBanner from "@/components/(public)/PageBanner";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import GuestInfo from "./component/GuestInfo";
import { useCreateBooking } from "@/hooks/public/booking";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { useCommonHomePageData } from "@/hooks/public/useCommonHomePageData";

const steps = ["Room Details", "Guest Info"];

export default function BookingPage() {
    const { data: bannerData } = useBanners();
    const { commonHomePageData } = useCommonHomePageData();
    const room_types = commonHomePageData?.room_types || [];

    const searchParams = useSearchParams();
    const [currentStep, setCurrentStep] = useState(0);

    // Step 1 data
    const [checkIn, setCheckIn] = useState<Date | undefined>(() => {
        const param = searchParams.get("checkIn");
        return param ? new Date(param) : undefined;
    });
    const [checkOut, setCheckOut] = useState<Date | undefined>(() => {
        const param = searchParams.get("checkOut");
        return param ? new Date(param) : undefined;
    });
    const [room, setRoom] = useState(() => searchParams.get("room") || "");
    const [guests, setGuests] = useState("");

    // Guest Information
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [specialRequests, setSpecialRequests] = useState("");

    const { mutate } = useCreateBooking();

    const handleContinue = () => {
        if (currentStep === 0) {
            if (!checkIn) return toast.error("Check-in date is required");
            if (!checkOut) return toast.error("Check-out date is required");
            if (!room) return toast.error("Please select a room type");
            if (!guests) return toast.error("Please select number of guests");
        }

        if (currentStep === 1) {
            if (!firstName) return toast.error("First name is required");
            if (!lastName) return toast.error("Last name is required");
            if (!email) return toast.error("Email is required");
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
            room_type: Number(room),
            full_name: `${firstName} ${lastName}`,
            email: email,
            phone: phoneNumber,
            check_in: checkIn ? format(checkIn, "yyyy-MM-dd") : "",
            check_out: checkOut ? format(checkOut, "yyyy-MM-dd") : "",
            guests: Number(guests),
            special_request: specialRequests,
        };

        mutate(payload, {
            onSuccess: () => {
                toast.success("Booking Confirmed!!");
                setCurrentStep(0);
                setCheckIn(new Date());
                setCheckOut(new Date());
                setRoom("");
                setGuests("");
                setFirstName("");
                setLastName("");
                setEmail("");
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
                image={getImageUrl(bannerData?.booking_page) || "/public/about-banner.png"}
                title="Book Your Stay"
                name=""
            />

            <div className="bg-foreground py-16 md:px-20 font-serif">
                <div className="container mx-auto">
                    {/* Step Indicator */}
                    <div className="flex items-center justify-center mb-10">
                        {steps.map((label, i) => (
                            <div key={i} className="flex items-center">
                                <div className="flex flex-col items-center gap-1.5">
                                    <div
                                        className={`w-10 h-10 border flex items-center justify-center text-sm
                                    ${i === currentStep
                                                ? "bg-secondary text-accent border-secondary"
                                                : "border-secondary text-secondary"
                                            }`}
                                    >
                                        {i + 1}
                                    </div>
                                    <span className="text-[10px] tracking-widest font-bold text-secondary uppercase">
                                        {label}
                                    </span>
                                </div>

                                {i < steps.length - 1 && (
                                    <div className="w-20 h-px bg-secondary mb-5" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Card */}
                    <div className="max-w-3xl mx-auto bg-foreground border border-secondary/20 sm:p-0 lg:p-10">

                        {/* STEP 1 - Room Details */}
                        {currentStep === 0 && (
                            <>
                                <h2 className="text-xl font-bold mb-7 text-primary">Room Details</h2>

                                <div className="grid grid-cols-2 gap-6 mb-6">
                                    {/* Check-in */}
                                    <div>
                                        <label className="text-[10px] uppercase text-secondary font-bold mb-2 block">
                                            Check-in Date <span className="text-red-500">*</span>
                                        </label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    className={cn(
                                                        "w-full h-12 justify-start text-left font-light border-primary/30 hover:bg-foreground hover:text-primary transition-all px-5",
                                                        !checkIn && "text-primary/60"
                                                    )}
                                                >
                                                    <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                                                    {checkIn ? format(checkIn, "MMM d, yyyy") : <span className="text-secondary">Check-in</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={checkIn}
                                                    onSelect={setCheckIn}
                                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </div>

                                    {/* Check-out */}
                                    <div>
                                        <label className="text-[10px] uppercase text-secondary font-bold mb-2 block">
                                            Check-out Date <span className="text-red-500">*</span>
                                        </label>
                                        <Popover>
                                            <PopoverTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    className={cn(
                                                        "w-full h-12 justify-start text-left font-light border-primary/30 hover:bg-foreground hover:text-primary transition-all px-5",
                                                        !checkOut && "text-primary/60"
                                                    )}
                                                >
                                                    <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                                                    {checkOut ? format(checkOut, "MMM d, yyyy") : <span className="text-secondary">Check-out</span>}
                                                </Button>
                                            </PopoverTrigger>
                                            <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                                                <Calendar
                                                    mode="single"
                                                    selected={checkOut}
                                                    onSelect={setCheckOut}
                                                    disabled={(date) => date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6 mb-8">
                                    {/* Room Type */}
                                    <div>
                                        <label className="text-[10px] uppercase text-secondary font-bold mb-2 block">
                                            Room Type <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <select
                                                value={room}
                                                onChange={(e) => setRoom(e.target.value)}
                                                className="w-full bg-transparent border-b border-primary py-3 text-primary text-sm focus:outline-none hover:bg-foreground transition-colors appearance-none"
                                            >
                                                <option value="" disabled className="bg-foreground text-secondary">
                                                    Select Room Type
                                                </option>
                                                {room_types.map((type) => (
                                                    <option key={type.id} value={type.id} className="bg-foreground text-secondary">
                                                        {type.name}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-primary pointer-events-none" />
                                        </div>
                                    </div>

                                    {/* Guests */}
                                    <div>
                                        <label className="text-[10px] uppercase text-secondary font-bold mb-2 block">
                                            No of Guests <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="number"
                                            value={guests}
                                            onChange={(e) => setGuests(e.target.value)}
                                            min={1}
                                            max={10}
                                            placeholder="Enter number of guests"
                                            className="w-full bg-transparent border-b border-primary py-3 text-primary text-sm outline-none hover:bg-foreground transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        onClick={handleContinue}
                                        className="bg-secondary text-accent px-8 py-3 text-xs uppercase tracking-widest hover:bg-primary/90 transition"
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
                                email={email}
                                phoneNumber={phoneNumber}
                                specialRequests={specialRequests}
                                setFirstName={setFirstName}
                                setLastName={setLastName}
                                setEmail={setEmail}
                                setPhoneNumber={setPhoneNumber}
                                setSpecialRequests={setSpecialRequests}
                                onBack={handleBack}
                                onContinue={handleContinue}
                                room={room}
                                checkIn={checkIn ? format(checkIn, "yyyy-MM-dd") : ""}
                                checkOut={checkOut ? format(checkOut, "yyyy-MM-dd") : ""}
                                guests={guests}
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}