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
        </div>
    );
}