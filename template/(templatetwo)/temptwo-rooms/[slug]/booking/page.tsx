"use client";

import { useEffect, useState } from "react";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { getRoomBySlug } from "@/services/public/room.api";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import type { RoomDetail } from "@/schema/public/room";
import { useCommonHomePageData } from "@/hooks/public/useCommonHomePageData";
import { useCreateBooking } from "@/hooks/public/booking";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import GuestInfo from "@/template/(templatetwo)/temptwo-booking/component/GuestInfo";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
});

const steps = ["Room Details", "Guest Info"];

interface RoomBookingPageProps {
  slug: string;
}

type Step1Errors = {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
};

type Step2Errors = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1">{message}</p>;
}

export default function TempTwoRoomBookingPage({ slug }: RoomBookingPageProps) {
  const { data: bannerData } = useBanners();
  const { commonHomePageData } = useCommonHomePageData();
  const room_types = commonHomePageData?.room_types || [];

  const [currentStep, setCurrentStep] = useState(0);

  // Room data fetched by slug
  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [roomLoading, setRoomLoading] = useState(true);

  // Step 1 data
  const [checkIn, setCheckIn] = useState<Date | undefined>();
  const [checkOut, setCheckOut] = useState<Date | undefined>();

  // Guest Information
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [guests, setGuests] = useState("");

  // Errors
  const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
  const [step2Errors, setStep2Errors] = useState<Step2Errors>({});

  const today = new Date().toISOString().split("T")[0];
  const { mutate } = useCreateBooking();

  const clearStep1Error = (field: keyof Step1Errors) =>
    setStep1Errors((prev) => ({ ...prev, [field]: undefined }));

  const clearStep2Error = (field: keyof Step2Errors) =>
    setStep2Errors((prev) => ({ ...prev, [field]: undefined }));

  // Fetch room by slug
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setRoomLoading(true);
        const res = await getRoomBySlug(slug);
        setRoom(res.data);
      } catch (err) {
        console.error("Failed to fetch room:", err);
        toast.error("Failed to load room details");
      } finally {
        setRoomLoading(false);
      }
    };

    if (slug) {
      fetchRoom();
    }
  }, [slug]);

  const validateStep1 = (): boolean => {
    const errors: Step1Errors = {};

    if (!checkIn) errors.checkIn = "Check-in date is required.";
    if (!checkOut) errors.checkOut = "Check-out date is required.";
    else if (checkIn && checkOut < checkIn)
      errors.checkOut = "Check-out must be on or after check-in.";

    if (!guests) errors.guests = "Please enter number of guests.";
    else if (isNaN(Number(guests)) || Number(guests) < 1 || Number(guests) > 10)
      errors.guests = "Guests must be between 1 and 10.";

    setStep1Errors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errors: Step2Errors = {};

    if (!firstName.trim()) errors.firstName = "First name is required.";
    if (!lastName.trim()) errors.lastName = "Last name is required.";
    if (!email.trim()) errors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.email = "Enter a valid email address.";
    if (!phoneNumber.trim()) errors.phoneNumber = "Phone number is required.";

    setStep2Errors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContinue = () => {
    if (currentStep === 0 && !validateStep1()) return;
    if (currentStep === 1 && !validateStep2()) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    mutate(
      {
        room_type: Number(room),
        full_name: `${firstName} ${lastName}`,
        email: email,
        phone: phoneNumber,
        check_in: checkIn ? format(checkIn, "yyyy-MM-dd") : "",
        check_out: checkOut ? format(checkOut, "yyyy-MM-dd") : "",
        guests: Number(guests),
        special_request: specialRequests,
      },
      {
        onSuccess: () => {
          toast.success("Booking Confirmed!!");
          setCurrentStep(0);
          setCheckIn(new Date()); setCheckOut(new Date());
          setGuests("");
          setFirstName(""); setLastName(""); setPhoneNumber(""); setEmail(""); setSpecialRequests("");
          setStep1Errors({}); setStep2Errors({});
        },
        onError: (error) => {
          console.error("Booking failed:", error);
          toast.error("Booking failed. Please try again.");
        },
      }
    );
  };

  if (roomLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-[#463F37] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-[#463F37]/70 tracking-widest uppercase">
            Loading room details...
          </p>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1
            className="text-3xl font-bold text-[#463F37] mb-2"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Room Not Found
          </h1>
          <p className="text-sm text-neutral-500">
            The room you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Banner */}
      <PageBanner
        image={
          getImageUrl(bannerData?.booking_page) || "/public/about-banner.png"
        }
        title="Book Your Stay"
        name=""
      />

      <div className="bg-background min-h-screen py-10 px-4 font-serif">
        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((label, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={` ${inter.className}  w-10 h-10 border flex items-center justify-center text-xs
                  ${i <= currentStep
                      ? "bg-[#463F37] text-background border-[#463F37]"
                      : "border-[#463F37] text-[#463F37]"
                    }`}
                >
                  {i + 1}
                </div>
                <span className="text-[10px] tracking-widest font-bold text-[#463F37] uppercase">
                  {label}
                </span>
              </div>

              {i < steps.length - 1 && (
                <div className={`${inter.className} w-20 h-px bg-[#463F37] mb-5`} />
              )}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <Container>
          <div className="max-w-2xl mx-auto bg-background border border-[#463F37]/5 p-10">
            {/* Left – Form Card */}
            <div className="bg-background w-full  ">
              {/* STEP 1 */}
              {currentStep === 0 && (
                <>
                  <h2
                    className={`${inter.className} text-xl font-bold mb-7`}
                  >
                    Room Details
                  </h2>

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    {/* Check-in */}
                    <div>
                      <label className={`${inter.className} text-[12px] uppercase text-[#463F37] font-bold`}>
                        Check-in Date{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              ` ${inter.className} w-full h-12 cursor-pointer justify-start text-neutral-11  text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5`,
                              !checkIn && "text-slate-400 font-medium",
                              step1Errors.checkIn && "border-red-400 hover:border-red-400"
                            )}
                          >
                            <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                            {checkIn ? format(checkIn, "MMM d, yyyy") : <span>Check-in</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                          <Calendar
                            mode="single"
                            selected={checkIn}
                            onSelect={(date) => { setCheckIn(date); clearStep1Error("checkIn"); }}
                            disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}

                          />
                        </PopoverContent>
                      </Popover>
                      <FieldError message={step1Errors.checkIn} />
                    </div>

                    {/* Check-out */}
                    <div>
                      <label className={`${inter.className} text-[12px] uppercase text-[#463F37] font-bold`}>
                        Check-out Date{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              `${inter.className}  w-full h-12 cursor-pointer justify-start text-neutral-11 text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5`,
                              !checkOut && "text-slate-400 font-medium",
                              step1Errors.checkOut && "border-red-400 hover:border-red-400"
                            )}
                          >
                            <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
                            {checkOut ? format(checkOut, "MMM d, yyyy") : <span>Check-out</span>}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
                          <Calendar
                            mode="single"
                            selected={checkOut}
                            onSelect={(date) => { setCheckOut(date); clearStep1Error("checkOut"); }}
                            disabled={(date) => date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))}
                          />
                        </PopoverContent>
                      </Popover>
                      <FieldError message={step1Errors.checkOut} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    {/* Room Type  */}
                    <div>
                      <label className=" ${inter.className} text-[12px] uppercase text-[#463F37] font-bold">
                        Room Type
                      </label>
                      <div className="relative">
                        <select
                          required
                          className={`${inter.className} w-full bg-transparent border-b border-[#463F37] py-2 text-sm appearance-none`}
                        >
                          <option value="" disabled>
                            Select Room Type
                          </option>

                          {room_types.length > 0 && (
                            room_types.map((type: any) => (
                              <option key={type.id} value={type.id}>
                                {type.name}
                              </option>
                            ))
                          )}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase text-[#463F37] font-bold">
                        No of Guests <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        value={guests}
                        onChange={(e) => { setGuests(e.target.value); clearStep1Error("guests"); }}
                        min={1}
                        max={10}
                        placeholder="Enter number of guests"
                        className={`${inter.className} w-full bg-transparent border-b py-2 text-sm outline-none ${step1Errors.guests ? "border-red-400" : "border-[#463F37]"}`}
                      />
                      <FieldError message={step1Errors.guests} />
                    </div>

                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleContinue}
                      className={`${inter.className} text-[12px] bg-[#463F37] text-background px-7 py-2  uppercase tracking-widest cursor-pointer hover:bg-[#463F37]/90 transition-all duration-300`}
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
                  setFirstName={(val: string) => { setFirstName(val); clearStep2Error("firstName"); }}
                  setLastName={(val: string) => { setLastName(val); clearStep2Error("lastName"); }}
                  setEmail={(val: string) => { setEmail(val); clearStep2Error("email"); }}
                  setPhoneNumber={(val: string) => { setPhoneNumber(val); clearStep2Error("phoneNumber"); }}
                  setSpecialRequests={setSpecialRequests}
                  onBack={handleBack}
                  onContinue={handleContinue}
                  room={String(room.id)}
                  checkIn={checkIn ? format(checkIn, "yyyy-MM-dd") : ""}
                  checkOut={checkOut ? format(checkOut, "yyyy-MM-dd") : ""}
                  guests={guests}

                />
              )}
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
}