// "use client";

// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { useCreateBooking } from "@/hooks/public/booking";
// import { useBanners } from "@/hooks/public/banner";
// import { getImageUrl } from "@/utils/getImageUrl";
// import { useCommonRoomPageData } from "@/hooks/public/useCommonRoomPageData";
// import GuestInfo from "@/template/(templateNine)/your-stay/components/GuestInfo";
// import { toast } from "sonner";
// import { getRoomBySlug } from "@/services/public/room.api";
// import { RoomDetail } from "@/schema/public/room";
// import { Calendar } from "@/components/ui/calendar";
// import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
// import { CalendarIcon, ChevronDown } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { format } from "date-fns";
// import { Button } from "@/components/ui/button";
// import { useCommonHomePageData } from "@/hooks/public/useCommonHomePageData";


// const steps = ["Room Details", "Guest Info"];

// type Step1Errors = {
//     checkIn?: string;
//     checkOut?: string;
//     room?: string;
//     guests?: string;
// };

// type Step2Errors = {
//     firstName?: string;
//     lastName?: string;
//     phoneNumber?: string;
//     email?: string;
// };

// function FieldError({ message }: { message?: string }) {
//     if (!message) return null;
//     return <p className="text-xs text-secondary mt-1">{message}</p>;
// }

// interface RetreatBookingPageProps {
//     slug: string;
// }

// const RetreatBookingPage = ({ slug }: RetreatBookingPageProps) => {
//     const { data: bannerData } = useBanners();
//     const { commonHomePageData } = useCommonHomePageData();
//     const room_types = commonHomePageData?.room_types || [];
//     const [room, setRoom] = useState<RoomDetail | null>();
//     const [roomLoading, setRoomLoading] = useState(true);
//     const [currentStep, setCurrentStep] = useState(0);

//     // Step 1
//     const [checkIn, setCheckIn] = useState<Date | undefined>();
//     const [checkOut, setCheckOut] = useState<Date | undefined>();
//     const [roomType, setRoomType] = useState("");
//     const [guests, setGuests] = useState("");

//     // Step 2
//     const [firstName, setFirstName] = useState("");
//     const [lastName, setLastName] = useState("");
//     const [phoneNumber, setPhoneNumber] = useState("");
//     const [email, setEmail] = useState("");
//     const [specialRequests, setSpecialRequests] = useState("");


//     // Fetch room by slug
//     useEffect(() => {
//         const fetchRoom = async () => {
//             try {
//                 setRoomLoading(true);
//                 const res = await getRoomBySlug(slug);
//                 setRoom(res.data);
//             } catch (err) {
//                 console.error("Failed to fetch room:", err);
//                 toast.error("Failed to load room details");
//             } finally {
//                 setRoomLoading(false);
//             }
//         };

//         if (slug) {
//             fetchRoom();
//         }
//     }, [slug]);



//     // Errors
//     const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
//     const [, setStep2Errors] = useState<Step2Errors>({});

//     const today = new Date().toISOString().split("T")[0];
//     const { mutate } = useCreateBooking();

//     const clearStep1Error = (field: keyof Step1Errors) =>
//         setStep1Errors((prev) => ({ ...prev, [field]: undefined }));

//     const clearStep2Error = (field: keyof Step2Errors) =>
//         setStep2Errors((prev) => ({ ...prev, [field]: undefined }));

//     const validateStep1 = (): boolean => {
//         const errors: Step1Errors = {};
//         if (!checkIn) errors.checkIn = "Check-in date is required.";
//         if (!checkOut) errors.checkOut = "Check-out date is required.";
//         else if (checkIn && checkOut <= checkIn)
//             errors.checkOut = "Check-out must be after check-in.";
//         if (!room) errors.room = "Please select a room.";
//         if (!guests) errors.guests = "Please select number of guests.";
//         setStep1Errors(errors);
//         return Object.keys(errors).length === 0;
//     };

//     const validateStep2 = (): boolean => {
//         const errors: Step2Errors = {};
//         if (!firstName.trim()) errors.firstName = "First name is required.";
//         if (!lastName.trim()) errors.lastName = "Last name is required.";
//         if (!phoneNumber.trim()) errors.phoneNumber = "Phone number is required.";
//         if (!email.trim()) errors.email = "Email is required.";
//         setStep2Errors(errors);
//         return Object.keys(errors).length === 0;
//     };

//     const handleContinue = () => {
//         if (currentStep === 0 && !validateStep1()) return;
//         if (currentStep === 1 && !validateStep2()) return;
//         if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
//     };

//     const handleBack = () => {
//         if (currentStep > 0) setCurrentStep(currentStep - 1);
//     };

//     const handleSubmit = () => {
//         mutate(
//             {
//                 room_type: Number(room),
//                 full_name: `${firstName} ${lastName}`,
//                 email: email,
//                 phone: phoneNumber,
//                 check_in: checkIn ? format(checkIn, "yyyy-MM-dd") : "",
//                 check_out: checkOut ? format(checkOut, "yyyy-MM-dd") : "",
//                 guests: Number(guests),
//                 special_request: specialRequests,
//             },
//             {
//                 onSuccess: () => {
//                     toast.success("Booking Confirmed!");
//                     setCurrentStep(0);
//                     setCheckIn(new Date()); setCheckOut(new Date());
//                     setRoom(null); setGuests("");
//                     setFirstName(""); setLastName(""); setPhoneNumber(""); setEmail(""); setSpecialRequests("");
//                     setStep1Errors({}); setStep2Errors({});
//                 },
//                 onError: () => {
//                     toast.error("Booking failed. Please try again.");
//                 },
//             }
//         );
//     };
//     const inputBorder = (hasError: boolean) =>
//         `w-full bg-transparent border-b py-2 text-sm outline-none ${hasError ? "border-secondary" : "border-accent/70"}`;

//     return (
//         <div>
//             {/* Hero Section */}
//             <section className="relative h-107.5 md:h-107.5 lg:h-135 overflow-hidden">
//                 <Image
//                     src={getImageUrl(bannerData?.booking_page) || "/public/hotel-image.jpg"}
//                     alt="Book Your Stay - Hotel Darbar"
//                     fill
//                     priority
//                     className="object-cover object-center"
//                 />
//                 <div className="absolute inset-0 bg-accent/35 z-10" />
//                 <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 lg:px-16">
//                     <h1
//                         className="text-4xl font-bold text-neutral-1 md:text-5xl lg:text-7xl"
//                         style={{ fontFamily: "'Cormorant Garamond', serif" }}
//                     >
//                         Book Your Stay
//                     </h1>
//                 </div>
//             </section>

//             {/* Booking Section */}
//             <div className="bg-neutral-2 min-h-screen py-10 px-4 font-serif">

//                 {/* Step Indicator */}
//                 <div className="flex items-center justify-center mb-10 flex-wrap gap-4">
//                     {steps.map((label, i) => (
//                         <div key={i} className="flex items-center">
//                             <div className="flex flex-col items-center gap-1.5">
//                                 <div
//                                     className={`w-10 h-10 border flex items-center justify-center text-sm ${i === currentStep
//                                         ? "bg-secondary text-white border-secondary"
//                                         : "border-accent/70 text-accent/70 bg-neutral-1"
//                                         }`}
//                                 >
//                                     {i + 1}
//                                 </div>
//                                 <span
//                                     className="text-[10px] tracking-widest font-bold text-neutral-11 uppercase"
//                                     style={{ fontFamily: "'Cormorant Garamond', serif" }}
//                                 >
//                                     {label}
//                                 </span>
//                             </div>
//                             {i < steps.length - 1 && (
//                                 <div className="w-20 h-px bg-accent/70 mb-5 hidden sm:block" />
//                             )}
//                         </div>
//                     ))}
//                 </div>

//                 {/* Booking Card */}
//                 <div className="max-w-2xl mx-auto bg-neutral-1  shadow-lg p-6 md:p-10">

//                     {/* STEP 1 */}
//                     {currentStep === 0 && (
//                         <>
//                             <h2 className="text-xl font-bold mb-7">Room Details</h2>

//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

//                                 {/* Check-in */}
//                                 <div>
//                                     <label className="text-[10px] uppercase text-neutral-9 font-bold">
//                                         Check-in Date <span className="text-secondary">*</span>
//                                     </label>
//                                     <Popover>
//                                         <PopoverTrigger asChild>
//                                             <Button
//                                                 variant="outline"
//                                                 className={cn(
//                                                     "w-full h-12 cursor-pointer justify-start text-neutral-11  text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
//                                                     !checkIn && "text-slate-400 font-medium"
//                                                 )}
//                                             >
//                                                 <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
//                                                 {checkIn ? format(checkIn, "MMM d, yyyy") : <span>Check-in</span>}
//                                             </Button>
//                                         </PopoverTrigger>
//                                         <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
//                                             <Calendar
//                                                 mode="single"
//                                                 selected={checkIn}
//                                                 onSelect={setCheckIn}
//                                                 disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}

//                                             />
//                                         </PopoverContent>
//                                     </Popover>
//                                     <FieldError message={step1Errors.checkIn} />
//                                 </div>

//                                 {/* Check-out */}
//                                 <div>
//                                     <label className="text-[10px] uppercase text-neutral-9 font-bold">
//                                         Check-out Date <span className="text-secondary">*</span>
//                                     </label>
//                                     <Popover>
//                                         <PopoverTrigger asChild>
//                                             <Button
//                                                 variant="outline"
//                                                 className={cn(
//                                                     "w-full h-12 cursor-pointer justify-start text-neutral-11 text-left font-light border-slate-100 rounded-2xl hover:bg-slate-50 hover:border-slate-200 transition-all px-5",
//                                                     !checkOut && "text-slate-400 font-medium"
//                                                 )}
//                                             >
//                                                 <CalendarIcon className="mr-3 h-4 w-4" strokeWidth={2.5} />
//                                                 {checkOut ? format(checkOut, "MMM d, yyyy") : <span>Check-out</span>}
//                                             </Button>
//                                         </PopoverTrigger>
//                                         <PopoverContent className="w-auto p-0 rounded-2xl shadow-2xl border-none overflow-hidden" align="start">
//                                             <Calendar
//                                                 mode="single"
//                                                 selected={checkOut}
//                                                 onSelect={setCheckOut}
//                                                 disabled={(date) => date < (checkIn || new Date(new Date().setHours(0, 0, 0, 0)))}
//                                             />
//                                         </PopoverContent>
//                                     </Popover>
//                                     <FieldError message={step1Errors.checkOut} />
//                                 </div>
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

//                                 {/* Room */}
//                                 <div>
//                                     <label className="text-[10px] uppercase text-neutral-9 font-bold">
//                                         Room Type <span className="text-secondary">*</span>
//                                     </label>
//                                     <div className="relative">

//                                         <select
//                                             required
//                                             className="w-full bg-transparent border-b border-primary py-2 text-sm appearance-none"
//                                         >
//                                             <option value="" disabled>
//                                                 Select Room Type
//                                             </option>

//                                             {room_types.length > 0 && (
//                                                 room_types.map((type: any) => (
//                                                     <option key={type.id} value={type.id}>
//                                                         {type.name}
//                                                     </option>
//                                                 ))
//                                             )}
//                                         </select>

//                                         {/* <ChevronDown className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" /> */}
//                                     </div>
//                                     <FieldError message={step1Errors.room} />
//                                 </div>

//                                 {/* Guests */}
//                                 <div>
//                                     <label className="text-[10px] uppercase text-neutral-9 font-bold">
//                                         No of Guests <span className="text-secondary">*</span>
//                                     </label>

//                                     <div className="relative">
//                                         <input
//                                             type="number"
//                                             value={guests}
//                                             onChange={(e) => setGuests(e.target.value)}
//                                             min={1}
//                                             max={10}
//                                             required
//                                             placeholder="Enter number of guests"
//                                             className="w-full bg-transparent border-b border-primary py-2 text-sm outline-none"
//                                         />
//                                     </div>
//                                 </div>
//                                 <FieldError message={step1Errors.guests} />
//                             </div>


//                             <div className="flex justify-end">
//                                 <button
//                                     onClick={handleContinue}
//                                     className="bg-secondary text-white px-7 cursor-pointer py-2 text-[16px] font-serif"
//                                 >
//                                     Continue
//                                 </button>
//                             </div>
//                         </>
//                     )}

//                     {/* STEP 2 */}
//                     {currentStep === 1 && (
//                         <GuestInfo
//                             firstName={firstName}
//                             lastName={lastName}
//                             phoneNumber={phoneNumber}
//                             email={email}
//                             specialRequests={specialRequests}
//                             setFirstName={(val: string) => { setFirstName(val); clearStep2Error("firstName"); }}
//                             setLastName={(val: string) => { setLastName(val); clearStep2Error("lastName"); }}
//                             setPhoneNumber={(val: string) => { setPhoneNumber(val); clearStep2Error("phoneNumber"); }}
//                             setEmail={(val: string) => { setEmail(val); clearStep2Error("email"); }}
//                             setSpecialRequests={setSpecialRequests}
//                             onBack={handleBack}
//                             onContinue={handleContinue}
//                             room={String(room?.id)}
//                             checkIn={checkIn ? format(checkIn, "yyyy-MM-dd") : ""}
//                             checkOut={checkOut ? format(checkOut, "yyyy-MM-dd") : ""}
//                             guests={guests}
//                         />
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default RetreatBookingPage;


import YourStay from '@/template/(templateNine)/your-stay/page'
import React from 'react'

const page = () => {
  return (
    <div>
      <YourStay />
    </div>
  )
}

export default page
