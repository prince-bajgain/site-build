"use client";

import { useCreateBooking } from "@/hooks/public/booking";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import PageBanner from "@/components/(public)/PageBanner";
import { Inter } from "next/font/google";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import GuestInfo from "./component/GuestInfo";
import PaymentInfo from "./component/PaymentInfo";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { useCommonHomePageData } from "@/hooks/public/useCommonHomePageData";
import { cn } from "@/lib/utils";

const inter = Inter({
    subsets: ["latin"],
});

const steps = ["Room Details", "Guest Info", "Payment & Confirmation"];

const BookingPage = () => {
    const router = useRouter();
    const { data: bannerData } = useBanners();
    const { commonHomePageData } = useCommonHomePageData();
    const room_types = commonHomePageData?.room_types || [];

    const [currentStep, setCurrentStep] = useState(0);

    const searchParams = useSearchParams();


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
    ;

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
            onSuccess: (data) => {
                toast.success("Booking submitted successfully!");

                const roomData = room_types.find((r: any) => String(r.id) === String(room));
                const roomName = roomData ? `${roomData.name}` : room;

                const checkInDate = new Date(checkIn!);
                const checkOutDate = new Date(checkOut!);
                const nights = Math.ceil(
                    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
                );

                const params = new URLSearchParams({
                    guestName: `${firstName} ${lastName}`,
                    phone: phoneNumber,
                    room: roomName,
                    checkIn: checkIn ? format(checkIn, "yyyy-MM-dd") : "",
                    checkOut: checkOut ? format(checkOut, "yyyy-MM-dd") : "",
                    nights: `${nights} night${nights > 1 ? "s" : ""}`,
                    roomPrice: data.data.total_price ?? "",
                    specialRequests: specialRequests,
                });

                setCurrentStep(0);
                setCheckIn(undefined);
                setCheckOut(undefined);
                setRoom("");
                setGuests("");
                setFirstName("");
                setLastName("");
                setEmail("")
                setPhoneNumber("");
                setSpecialRequests("");

                router.push(`/booking/BookingConformation?${params.toString()}`);
            },
            onError: () => {
                toast.error("Booking failed. Please try again.");
            },
        });
    };

  return (
    <div>
      {/* Hero Banner */}
      <PageBanner
        image={
          getImageUrl(bannerData?.booking_page) || "/public/about-banner.png"
        }
        title="Book Your Stay"
        name=""
      />

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-5 py-16 font-serif">
        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-14 flex-wrap gap-y-4 gap-x-2">
          {steps.map((label, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={` ${inter.className} w-10 h-10 border flex items-center justify-center text-xs transition-all duration-300
                                        ${
                                          i <= currentStep
                                            ? "bg-secondary text-white border-accent"
                                            : "border-accent text-accent"
                                        }`}
                >
                  {i + 1}
                </div>

                <span
                  className={`${inter.className} text-[10px] tracking-widest font-bold text-accent uppercase text-center`}
                >
                  {label}
                </span>
              </div>

              {i < steps.length - 1 && (
                <div className="w-16 md:w-28 h-px bg-accent mx-4 mb-5" />
              )}
            </div>
          ))}
        </div>

        {/* Booking Card */}
        <div className="max-w-2xl mx-auto bg-background/20 border border-accent/5 p-6 md:p-10">
          {/* STEP 1 */}
          {currentStep === 0 && (
            <>
              <h2
                className={`${inter.className} text-xl font-bold mb-7`}
              >
                Room Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Check-in */}
                <div className="flex flex-col gap-1">
                  <label
                    className={`${inter.className} text-[12px] uppercase text-accent font-bold`}
                  >
                    Check-in Date <span className="text-red-500">*</span>
                  </label>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          ` ${inter.className} w-full h-12 cursor-pointer justify-start text-neutral-11 text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5`,
                          !checkIn && "text-slate-400 font-medium"
                        )}
                      >
                        <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                        {checkIn ? (
                          format(checkIn, "MMM d, yyyy")
                        ) : (
                          <span>Check-in</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={checkIn}
                        onSelect={setCheckIn}
                        disabled={(date) =>
                          date <
                          new Date(new Date().setHours(0, 0, 0, 0))
                        }
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                {/* Check-out */}
                <div className="flex flex-col gap-1">
                  <label
                    className={`${inter.className} text-[12px] uppercase text-accent font-bold`}
                  >
                    Check-out Date <span className="text-red-500">*</span>
                  </label>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          ` ${inter.className} w-full h-12 cursor-pointer justify-start text-neutral-11 text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5`,
                          !checkOut && "text-slate-400 font-medium"
                        )}
                      >
                        <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                        {checkOut ? (
                          format(checkOut, "MMM d, yyyy")
                        ) : (
                          <span>Check-out</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent
                      className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden"
                      align="start"
                    >
                      <Calendar
                        mode="single"
                        selected={checkOut}
                        onSelect={setCheckOut}
                        disabled={(date) =>
                          date <
                          (checkIn ||
                            new Date(new Date().setHours(0, 0, 0, 0)))
                        }
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Room  Type*/}
                <div className="flex flex-col gap-1">
                  <label
                    className={`${inter.className} text-[12px] uppercase text-accent font-bold`}
                  >
                    Room <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <select
                      value={room}
                      onChange={(e) => setRoom(e.target.value)}
                      required
                      className={`${inter.className} w-full bg-transparent border-b border-accent py-2 text-sm appearance-none outline-none text-accent`}
                    >
                      <option
                        value=""
                        disabled
                        className={`${inter.className} font-medium text-gray-300`}
                      >
                        Select Room Type
                      </option>

                      {room_types.length > 0 &&
                        room_types.map((type: any) => (
                          <option key={type.id} value={type.id}>
                            {type.name}
                          </option>
                        ))}
                    </select>

                    <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
                  </div>
                </div>

                {/* Guests */}
                <div className="flex flex-col gap-1">
                  <label
                    className={`${inter.className} text-[12px] uppercase text-accent font-bold`}
                  >
                    No of Guests <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <input
                      type="number"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      min={1}
                      max={10}
                      required
                      placeholder="Enter number of guests"
                      className={`${inter.className} w-full bg-transparent border-b border-accent py-2 text-sm outline-none text-accent placeholder:text-accent/40`}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleContinue}
                  className={`${inter.className} text-[12px] bg-secondary text-white px-7 py-2 uppercase tracking-widest cursor-pointer hover:bg-secondary/90 transition-all duration-300`}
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
              email={email}
              setEmail={setEmail}
              specialRequests={specialRequests}
              setFirstName={setFirstName}
              setLastName={setLastName}
              setPhoneNumber={setPhoneNumber}
              setSpecialRequests={setSpecialRequests}
              onBack={handleBack}
              onContinue={handleContinue}
              room={room}
              checkIn={checkIn ? format(checkIn, "yyyy-MM-dd") : ""}
              checkOut={
                checkOut ? format(checkOut, "yyyy-MM-dd") : ""
              }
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