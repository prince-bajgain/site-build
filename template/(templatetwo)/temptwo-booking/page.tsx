    "use client";

    import { useCreateBooking } from "@/hooks/public/booking";
    import { ChevronDown } from "lucide-react";
    import Image from "next/image";
    import { Inter } from "next/font/google";
    import { useState } from "react";
    import { toast } from "sonner";
    import GuestInfo from "./component/GuestInfo";
    import PaymentInfo from "./component/PaymentInfo";
    import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";

    const inter = Inter({
        subsets: ["latin"],
    });

    const steps = ["Room Details", "Guest Info", "Payment"];

    const BookingPage = () => {
         const { roomData: rooms = [] } = useCommonRoomPageData();

        const [currentStep, setCurrentStep] = useState(0);

        const today = new Date().toISOString().split("T")[0];

        const [checkIn, setCheckIn] = useState("");
        const [checkOut, setCheckOut] = useState("");
        const [room, setRoom] = useState("");
        const [guests, setGuests] = useState("");

        const [firstName, setFirstName] = useState("");
        const [lastName, setLastName] = useState("");
        const [phoneNumber, setPhoneNumber] = useState("");
        const [specialRequests, setSpecialRequests] = useState("");

        const { mutate } = useCreateBooking();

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
            if (currentStep > 0) {
                setCurrentStep(currentStep - 1);
            }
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
                    toast.success("Booking Confirmed!!");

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
            <div className="bg-himalyan-2 min-h-screen">

                {/* Hero Banner */}
                <section className="relative w-full h-80 md:h-125 overflow-hidden">
                    <Image
                        src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
                        alt="Booking Banner"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />

                    <div className="absolute inset-0 bg-foreground/45" />

                    <div className="absolute inset-0 flex items-center px-8 lg:px-16">
                        <h1
                            style={{ fontFamily: "var(--font-playfair)" }}
                            className="text-himalyan-2 text-4xl md:text-7xl font-semibold tracking-wide"
                        >
                            Book Your Stay
                        </h1>
                    </div>
                </section>

                {/* Main Content */}
                <div className="max-w-5xl mx-auto px-5 py-16">

                    {/* Step Indicator */}
                    <div className="flex items-center justify-center mb-10 flex-wrap gap-3">
                        {steps.map((label, i) => (
                            <div key={i} className="flex items-center">
                                <div className="flex flex-col items-center gap-1.5">
                                    <div
                                        className={`w-12 h-12 md:w-20 md:h-20 border flex items-center justify-center text-sm
                                        ${
                                            i === currentStep
                                                ? "bg-foreground text-background border-foreground"
                                                : "border-foreground text-foreground"
                                        }`}
                                    >
                                        {i + 1}
                                    </div>

                                    <span className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground uppercase text-center`}>
                                        {label}
                                    </span>
                                </div>

                                {i < steps.length - 1 && (
                                    <div className="w-16 md:w-20 h-px bg-foreground mb-5" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Booking Card */}
                    <div className="max-w-2xl mx-auto bg-foreground/10 border border-foreground/10 p-6 md:p-10">

                        {/* STEP 1 */}
                        {currentStep === 0 && (
                            <>
                                <h2 className="text-xl md:text-2xl font-bold mb-7 ]"
                                style={{
                                    fontFamily: "'Cormorant Garamond', serif"
                                }}>
                                    Room Details
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

                                    {/* Check-in */}
                                    <div>
                                        <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground/70 uppercase text-center`}>
                                            Check-in Date <span className="text-red-500">*</span>
                                        </label>

                                        <input
                                            type={checkIn ? "date" : "text"}
                                            placeholder="Select check-in date"
                                            value={checkIn}
                                            min={today}
                                            onFocus={(e) => (e.target.type = "date")}
                                            onBlur={(e) =>
                                                !checkIn && (e.target.type = "text")
                                            }
                                            onChange={(e) =>
                                                setCheckIn(e.target.value)
                                            }
                                            className="w-full bg-transparent border-b border-foreground py-2 text-sm outline-none"
                                        />
                                    </div>

                                    {/* Check-out */}
                                    <div>
                                        <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground/70 uppercase text-center`}>
                                            Check-out Date <span className="text-red-500">*</span>
                                        </label>

                                        <input
                                            type={checkOut ? "date" : "text"}
                                            placeholder="Select check-out date"
                                            value={checkOut}
                                            min={checkIn || today}
                                            onFocus={(e) => (e.target.type = "date")}
                                            onBlur={(e) =>
                                                !checkOut && (e.target.type = "text")
                                            }
                                            onChange={(e) =>
                                                setCheckOut(e.target.value)
                                            }
                                            className="w-full bg-transparent border-b border-foreground py-2 text-sm outline-none"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                                    {/* Room */}
                                    <div>
                                        <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground/70 uppercase text-center`}>
                                            Room <span className="text-red-500">*</span>
                                        </label>

                                        <div className="relative">
                                            <select
                                                value={room}
                                                onChange={(e) =>
                                                    setRoom(e.target.value)
                                                }
                                                className={`${inter.className} w-full bg-transparent border-b border-foreground py-2 text-sm appearance-none outline-none`}
                                            >
                                                <option value="" disabled>
                                                    Select Room No.
                                                </option>

                                                {rooms.map((r) => (
                                                    <option key={r.id} value={r.id}>
                                                        Room {r.name} - {r.room_number}
                                                    </option>
                                                ))}

                                            </select>

                                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground" />
                                        </div>
                                    </div>

                                    {/* Guests */}
                                    <div>
                                        <label className={`${inter.className} text-[12px] tracking-widest font-medium text-foreground/70 uppercase text-center`}>
                                            No of Guests <span className="text-red-500">*</span>
                                        </label>

                                        <div className="relative">
                                            <select
                                                value={guests}
                                                onChange={(e) =>
                                                    setGuests(e.target.value)
                                                }
                                                className={`${inter.className} w-full bg-transparent border-b border-foreground py-2 text-sm appearance-none outline-none`}
                                            >
                                                <option value="" disabled>
                                                    Select Guests
                                                </option>

                                                {rooms.map((r) => (
                                                    <option key={r.id} value={r.id}>
                                                        Guest {r.capacity}
                                                    </option>
                                                ))}

                                            </select>

                                            <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground" />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end">
                                    <button
                                        onClick={handleContinue}
                                        className={`${inter.className} bg-foreground text-background px-7 py-2.5 text-xs uppercase tracking-widest cursor-pointer`}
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
    };

    export default BookingPage;