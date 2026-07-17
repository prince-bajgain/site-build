"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getRoomBySlug } from "@/services/public/room.api";
import { useCreateBooking } from "@/hooks/public/booking";
import { useBanners } from "@/hooks/public/banner";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
import { useAppSelector } from "@/store/hooks";

import StepIndicator from "./components/StepIndicator";
import RoomDetailsStep from "./components/RoomDetailsStep";
import GuestInfoStep from "./components/GuestInfoStep";
import PageHeroSection from "@/template/(templateseven)/components/PageHeroSection";

const STEPS = ["ROOM DETAILS", "GUEST INFO"];

export default function BookingPage({ slug }: { slug: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [room, setRoom] = useState<any>(null);
  const [guestsCount, setGuestsCount] = useState<number>(1);

  // Step 1
  const today = new Date().toLocaleDateString("en-CA");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [s1Err, setS1Err] = useState<Record<string, string>>({});

  // Step 2
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("guest@example.com");
  const [phone, setPhone] = useState("");
  const [special, setSpecial] = useState("");
  const [s2Err, setS2Err] = useState<Record<string, string>>({});

  const fontStyle = {
    fontFamily: "Arial, sans-serif",
    fontWeight: 400,
    fontStyle: "normal",
  };

  const { data: bannerData } = useBanners();
  const { roomData: rooms = [] } = useCommonRoomPageData();
  const { mutate, isPending } = useCreateBooking();
  const { header_and_hero } = useAppSelector((state) => state.websiteContent);
  const hotelName = header_and_hero?.title || "Hotel";

  useEffect(() => {
    if (slug) {
      getRoomBySlug(slug)
        .then((res) => {
          const roomObj = res.data ?? res;
          setRoom(roomObj);
          setGuestsCount(roomObj.capacity || 1);
        })
        .catch(console.error);
    }
  }, [slug]);

  useEffect(() => {
    if (!slug && rooms && rooms.length > 0 && !room) {
      const firstRoom = rooms[0];
      setRoom(firstRoom);
      setGuestsCount(firstRoom.capacity || 1);
    }
  }, [slug, rooms, room]);

  useEffect(() => {
    if (room && guestsCount > room.capacity) {
      setGuestsCount(room.capacity);
    }
  }, [room, guestsCount]);

  // Update default email when name changes to keep form data realistic
  useEffect(() => {
    if (firstName.trim()) {
      setEmail(`${firstName.toLowerCase().replace(/\s+/g, "")}@example.com`);
    } else {
      setEmail("guest@example.com");
    }
  }, [firstName]);

  const handleRoomIdChange = (id: number) => {
    const selected = rooms.find((r: any) => r.id === id);
    if (selected) {
      setRoom(selected);
    }
  };

  const validate1 = () => {
    const e: Record<string, string> = {};
    if (!checkIn) e.checkIn = "Required";
    if (!checkOut) e.checkOut = "Required";
    else if (checkIn && checkOut <= checkIn) e.checkOut = "Must be after check-in";
    setS1Err(e);
    return !Object.keys(e).length;
  };

  const validate2 = () => {
    const e: Record<string, string> = {};
    if (!firstName.trim()) e.firstName = "Required";
    if (!lastName.trim()) e.lastName = "Required";
    if (!phone.trim()) {
      e.phone = "Required";
    } else if (!/^\d+$/.test(phone.trim())) {
      e.phone = "Phone must contain numbers only";
    } else if (phone.trim().length < 10) {
      e.phone = "Must be at least 10 digits";
    }
    if (!email.trim()) {
      e.email = "Required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      e.email = "Invalid email";
    }
    setS2Err(e);
    return !Object.keys(e).length;
  };

  const handleContinue = () => {
    if (step === 0 && !validate1()) return;
    if (step === 1 && !validate2()) return;

    if (step < 1) {
      setStep(step + 1);
      return;
    }
    if (!room) return;

    const roomTypeId = typeof room.room_type === "object" ? room.room_type?.id : room.room_type;

    mutate(
      {
        room_type: Number(roomTypeId),
        full_name: `${firstName} ${lastName}`,
        email: email,
        phone: phone,
        check_in: checkIn,
        check_out: checkOut,
        guests: guestsCount,
        special_request: special || "",
      },
      {
        onSuccess: (data) => {
          toast.success("Booking Confirmed!");
          const checkInDate = new Date(checkIn);
          const checkOutDate = new Date(checkOut);
          const nightsCount = Math.ceil(
            (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
          );
          const roomLabel = `${room.name || "Standard Room"} - Room ${room.room_number}`;

          const params = new URLSearchParams({
            guestName: `${firstName} ${lastName}`,
            phone: phone,
            room: roomLabel,
            checkIn: checkIn,
            checkOut: checkOut,
            nights: `${nightsCount} night${nightsCount > 1 ? "s" : ""}`,
            roomPrice: data?.data?.total_price || String(room.price * nightsCount),
            specialRequests: special || "None",
            hotelName: hotelName,
          });

          router.push(`/booking/BookingConformation?${params.toString()}`);
        },
        onError: () => toast.error("Booking failed. Please try again."),
      }
    );
  };

  const roomLoading = slug ? !room : (rooms.length === 0);

  if (roomLoading) {
    return (
      <div className="bg-[#FAFAFA] min-h-screen animate-pulse" style={fontStyle}>
        <PageHeroSection
          title="Book Your Stay"
          bannerKey="booking_page"
          align="center"
        />

        <div className="container mx-auto py-16">
          {/* Step Indicator Skeleton */}
          <div className="flex items-center justify-center mb-10 w-full max-w-2xl mx-auto px-2">
            <div className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <div className="w-9 h-9 rounded-full bg-slate-200 border-2 border-slate-300" />
                <div className="h-3 bg-slate-200 rounded w-16" />
              </div>
              <div className="flex-1 h-px mx-2 -mt-5 min-w-[30px] sm:min-w-[60px] bg-slate-200" />
            </div>
            <div className="flex items-center">
              <div className="flex flex-col items-center gap-2 shrink-0">
                <div className="w-9 h-9 rounded-full bg-slate-100 border-2 border-slate-200" />
                <div className="h-3 bg-slate-100 rounded w-16" />
              </div>
            </div>
          </div>

          {/* Form Card Skeleton */}
          <div className="max-w-4xl mx-auto bg-white rounded-xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100/50">
            <div className="h-6 bg-slate-200 rounded w-1/4 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-12 bg-slate-200 rounded-xl w-full" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-12 bg-slate-200 rounded-xl w-full" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div className="space-y-2">
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-12 bg-slate-200 rounded-xl w-full" />
              </div>
              <div className="space-y-2">
                <div className="h-3 bg-slate-100 rounded w-1/3" />
                <div className="h-12 bg-slate-200 rounded-xl w-full" />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <div className="h-12 bg-slate-200 rounded-lg w-32" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAFAFA] min-h-screen" style={fontStyle}>
      <PageHeroSection
        title="Book Your Stay"
        bannerKey="booking_page"
        align="center"
      />

      <div className="container mx-auto py-16">
        <StepIndicator steps={STEPS} currentStep={step} />

        <div className="max-w-4xl mx-auto bg-white rounded-xl p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-slate-100/50">
          {step === 0 && (
            <RoomDetailsStep
              checkIn={checkIn}
              checkOut={checkOut}
              selectedRoomId={room ? room.id : ""}
              selectedGuests={guestsCount}
              roomsList={rooms}
              roomCapacity={room ? room.capacity : 1}
              today={today}
              errors={s1Err}
              setCheckIn={setCheckIn}
              setCheckOut={setCheckOut}
              setRoomId={handleRoomIdChange}
              setGuests={setGuestsCount}
              clearError={(f) => setS1Err((p) => ({ ...p, [f]: "" }))}
              onContinue={handleContinue}
            />
          )}

          {step === 1 && (
            <GuestInfoStep
              firstName={firstName}
              lastName={lastName}
              email={email}
              phone={phone}
              special={special}
              errors={s2Err}
              isPending={isPending}
              setFirstName={setFirstName}
              setLastName={setLastName}
              setEmail={setEmail}
              setPhone={setPhone}
              setSpecial={setSpecial}
              clearError={(f) => setS2Err((p) => ({ ...p, [f]: "" }))}
              onBack={() => setStep(0)}
              onContinue={handleContinue}
            />
          )}
        </div>
      </div>
    </div>
  );
}
