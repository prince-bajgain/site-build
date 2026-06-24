"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { getRoomBySlug } from "@/services/public/room.api";
import { useCreateBooking } from "@/hooks/public/booking";
import { useBanners } from "@/hooks/public/banner";
import { getImageUrl } from "@/utils/getImageUrl";
import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";

import { fieldFont } from "./components/FormFields";
import StepIndicator from "./components/StepIndicator";
import RoomDetailsStep from "./components/RoomDetailsStep";
import GuestInfoStep from "./components/GuestInfoStep";
import PaymentStep from "./components/PaymentStep";

const STEPS = ["ROOM DETAILS", "GUEST INFO", "PAYMENT"];

export default function BookingPage({ slug }: { slug: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [room, setRoom] = useState<any>(null);
  const [guestsCount, setGuestsCount] = useState<number>(1);

  // Step 1
  const today = new Date().toISOString().split("T")[0];
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [s1Err, setS1Err] = useState<Record<string, string>>({});

  // Step 2
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [special, setSpecial] = useState("");
  const [s2Err, setS2Err] = useState<Record<string, string>>({});

  // Step 3
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const { data: bannerData } = useBanners();
  const { roomData: rooms = [] } = useCommonRoomPageData();
  const { mutate, isPending } = useCreateBooking();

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

  // Adjust guests count if room changes and exceeds capacity
  useEffect(() => {
    if (room && guestsCount > room.capacity) {
      setGuestsCount(room.capacity);
    }
  }, [room, guestsCount]);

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
    if (!phone.trim()) e.phone = "Required";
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
    
    if (step < 2) {
      setStep(step + 1);
      return;
    }
    if (!room) return;

    mutate(
      {
        room: room.id,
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
          });

          router.push(`/booking/BookingConformation?${params.toString()}`);
        },
        onError: () => toast.error("Booking failed. Please try again."),
      }
    );
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative h-52 md:h-72 overflow-hidden">
        <Image
          src={getImageUrl(bannerData?.booking_page) || "/placeholder.jpg"}
          alt="Book Your Stay"
          fill
          priority
          unoptimized
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-end px-6 pb-8 md:pb-12">
          <h1
            className="text-white text-4xl md:text-5xl font-bold tracking-wide uppercase"
            style={fieldFont}
          >
            Book Your Stay
          </h1>
        </div>
      </section>

      <div className="container py-10 lg:py-14 px-4 sm:px-6">
        {/* Step indicator */}
        <StepIndicator steps={STEPS} currentStep={step} />

        {/* Card */}
        <div className="max-w-4xl mx-auto bg-zinc-50 border border-zinc-100 p-5 sm:p-8 lg:p-10">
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

          {step === 2 && (
            <PaymentStep
              cardName={cardName}
              cardNumber={cardNumber}
              cardExpiry={cardExpiry}
              cardCvc={cardCvc}
              isPending={isPending}
              setCardName={setCardName}
              setCardNumber={setCardNumber}
              setCardExpiry={setCardExpiry}
              setCardCvc={setCardCvc}
              onBack={() => setStep(1)}
              onContinue={handleContinue}
            />
          )}
        </div>
      </div>
    </div>
  );
}
