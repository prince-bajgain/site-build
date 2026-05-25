import { useCreateBooking } from "@/hooks/public/booking";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";


const steps = ["Room Details", "Guest Info", "Payment"];

const BookingPage = () => {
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
            <h1>
                {/* ─── Hero Banner ─── */}
                <section className="relative w-full h-80 md:h-125 overflow-hidden">
                    <Image
                        src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80"
                        alt="Contact"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />

                    <div className="absolute inset-0 bg-black/45" />

                    <div className="absolute inset-0 flex items-center px-8 lg:px-16">
                        <h1
                            style={{ fontFamily: "var(--font-playfair)" }}
                            className="text-himalyan-2 text-4xl md:text-7xl font-semibold tracking-wide"
                        >
                            Book Your Stay
                        </h1>
                    </div>
                </section>
            </h1>
        </div>
    )
}

export default BookingPage