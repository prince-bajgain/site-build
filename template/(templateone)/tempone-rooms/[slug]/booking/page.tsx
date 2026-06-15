"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import GuestInfo from "@/template/(templateone)/tempone-booking/component/GuestInfo";
import { useCreateBooking } from "@/hooks/public/booking";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { getRoomBySlug } from "@/services/public/room.api";
import PageBanner from "@/components/(public)/PageBanner";
import Image from "next/image";
import { BACKEND_URL } from "@/apiConfig/backendURL";
import Container from "@/components/ui/container";
import type { RoomDetail } from "@/schema/public/room";

const steps = ["Room Details", "Guest Info"];

interface RoomBookingPageProps {
  slug: string;
}

export default function TempOneRoomBookingPage({ slug }: RoomBookingPageProps) {
  const { data: bannerData } = useBanners();

  const [currentStep, setCurrentStep] = useState(0);

  // Room data fetched by slug
  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [roomLoading, setRoomLoading] = useState(true);

  // Step 1 data
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Guest Information
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const today = new Date().toISOString().split("T")[0];

  // Fetch room by slug
  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setRoomLoading(true);
        const res = await getRoomBySlug(slug);
        setRoom(res.data);
        // guests value comes directly from backend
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

  const mainImage = room
    ? (() => {
      const path = room.main_image;
      if (!path) return "/placeholder.jpg";
      if (path.startsWith("http://") || path.startsWith("https://"))
        return path;
      if (path.startsWith("/media/")) return `${BACKEND_URL}${path}`;
      return `${BACKEND_URL}/media/${path}`;
    })()
    : "/placeholder.jpg";

  const guests = room ? String(room.capacity) : "";

  const handleContinue = () => {
    if (currentStep === 0) {
      if (!checkIn) return toast.error("Check-in date is required");
      if (!checkOut) return toast.error("Check-out date is required");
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



  if (roomLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-primary/70 tracking-widest uppercase">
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
            className="text-3xl font-bold text-primary mb-2"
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
                  className={`w-10 h-10 border flex items-center justify-center text-sm
                  ${i <= currentStep
                      ? "bg-primary text-background border-primary"
                      : "border-primary text-primary"
                    }`}
                >
                  {i + 1}
                </div>
                <span className="text-[10px] tracking-widest font-bold text-primary uppercase">
                  {label}
                </span>
              </div>

              {i < steps.length - 1 && (
                <div className="w-20 h-px bg-primary mb-5" />
              )}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <Container>
          <div className="max-w-2xl mx-auto bg-background border border-primary/5 p-10">
            {/* Left – Form Card */}
            <div className="bg-background w-full  ">
              {/* STEP 1 */}
              {currentStep === 0 && (
                <>
                  <h2
                    className="text-xl font-bold mb-7"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Room Details
                  </h2>

                  {/* Pre-selected Room (read only) */}
                  {/* <div className="mb-6">
                    <label className="text-[10px] uppercase text-primary font-bold">
                      Selected Room
                    </label>
                    <div className="w-full bg-primary/5 border-b border-primary py-3 px-3 text-sm text-primary font-medium">
                      {room.name} — Room {room.room_number}
                    </div>
                  </div> */}

                  <div className="grid grid-cols-2 gap-6 mb-6">
                    {/* Check-in */}
                    <div>
                      <label className="text-[10px] uppercase text-primary font-bold">
                        Check-in Date{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type={checkIn ? "date" : "text"}
                        placeholder="Select check-in date"
                        required
                        value={checkIn}
                        min={today}
                        onFocus={(e) => (e.target.type = "date")}
                        onBlur={(e) =>
                          !checkIn && (e.target.type = "text")
                        }
                        onChange={(e) => setCheckIn(e.target.value)}
                        className="w-full bg-transparent border-b border-primary py-2 text-sm outline-none"
                      />
                    </div>

                    {/* Check-out */}
                    <div>
                      <label className="text-[10px] uppercase text-primary font-bold">
                        Check-out Date{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type={checkOut ? "date" : "text"}
                        placeholder="Select check-out date"
                        required
                        value={checkOut}
                        min={checkIn || today}
                        onFocus={(e) => (e.target.type = "date")}
                        onBlur={(e) =>
                          !checkOut && (e.target.type = "text")
                        }
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="w-full bg-transparent border-b border-primary py-2 text-sm outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    {/* Guests (from backend) */}
                    <div>
                      <label className="text-[10px] uppercase text-primary font-bold">
                        No of Guests
                      </label>
                      <div className="w-full  border-b border-primary py-2 text-sm text-primary font-medium">
                        {room.capacity} {room.capacity === 1 ? "Guest" : "Guests"}
                      </div>
                    </div>

                    {/* Room Type (read only info) */}
                    <div>
                      <label className="text-[10px] uppercase text-primary font-bold">
                        Room
                      </label>
                      {/* <div className="w-full border-b border-primary py-2 text-sm text-primary/70">
                        {room.room_type?.name ?? "—"}
                      </div> */}

                      <div className="w-full  border-b border-primary py-2 text-sm text-primary font-medium">
                        {room.name} — Room {room.room_number}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleContinue}
                      className="bg-primary text-background px-7 py-2 text-xs uppercase tracking-widest cursor-pointer hover:bg-primary/90 transition-all duration-300"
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
                  room={String(room.id)}
                  checkIn={checkIn}
                  checkOut={checkOut}
                  guests={guests}
                />
              )}
            </div>

            {/* Right – Room Summary Sidebar */}
            {/* <div className="hidden lg:block">
              <div className="sticky top-24 border border-[#E9EAEB] bg-neutral-1 overflow-hidden">
              
                <div className="relative h-48 w-full">
                  <Image
                    src={mainImage}
                    alt={room.name}
                    fill
                    unoptimized
                    className="object-cover object-center"
                  />
                </div>

                
                <div className="p-6">
                  <h3
                    className="text-lg font-bold text-[#0D243A] mb-1"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {room.name}
                  </h3>
                  <p className="text-xs text-[#0D243A]/60 mb-4">
                    Room {room.room_number} •{" "}
                    {room.room_type?.name ?? "Room"} •{" "}
                    {room.capacity} Guests
                  </p>

                  <div className="border-t border-[#E9EAEB] pt-4">
                    <p className="text-xs font-bold tracking-[0.2em] text-primary-12 uppercase mb-2">
                      Price
                    </p>
                    <span
                      className="text-2xl font-bold text-primary italic"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      Rs {room.price}/night
                    </span>
                  </div>

                  
                  {checkIn && checkOut && (
                    <div className="border-t border-[#E9EAEB] pt-4 mt-4 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-[#0D243A]/60">Check-in</span>
                        <span className="font-medium text-[#0D243A]">
                          {checkIn}
                        </span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-[#0D243A]/60">Check-out</span>
                        <span className="font-medium text-[#0D243A]">
                          {checkOut}
                        </span>
                      </div>
                      {(() => {
                        const nights = Math.ceil(
                          (new Date(checkOut).getTime() -
                            new Date(checkIn).getTime()) /
                          (1000 * 60 * 60 * 24)
                        );
                        if (nights > 0)
                          return (
                            <>
                              <div className="flex justify-between text-xs">
                                <span className="text-[#0D243A]/60">
                                  Nights
                                </span>
                                <span className="font-medium text-[#0D243A]">
                                  {nights}
                                </span>
                              </div>
                              <div className="border-t border-[#E9EAEB] pt-2 flex justify-between text-sm">
                                <span className="font-bold text-[#0D243A]">
                                  Total
                                </span>
                                <span
                                  className="font-bold text-primary"
                                  style={{
                                    fontFamily: "var(--font-cormorant)",
                                  }}
                                >
                                  Rs {room.price * nights}
                                </span>
                              </div>
                            </>
                          );
                        return null;
                      })()}
                    </div>
                  )}
                </div>
              </div>
            </div> */}
          </div>
        </Container>
      </div>
    </div>
  );
}
