"use client";


import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useHeroHeader } from "@/hooks/public/hero-header";

export default function HeroSection() {
    const { data } = useHeroHeader()
    const hero = data?.data
    const title = hero?.title
    const subTitle = hero?.sub_title
    const bannerImage = hero?.background_image;



    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [category, setCategory] = useState("Deluxe Room");

    return (
        <main className="w-full  bg-[#FBF0E7]">
            {/* ─── Hero Section ─── */}
            <section className="relative w-full h-[400px] lg:h-[90vh] min-h-[400px] flex items-center overflow-hidden">
                {/* Background Image */}
                <Image
                    src={bannerImage || "/goa_baech.jpg"}
                    alt="Hero"
                    fill
                    priority
                    className="object-cover object-center"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/40 z-10" />

                {/* Content */}
                <div className="relative z-20  container mx-auto px-3 lg:px-7 text-center lg:text-left flex flex-col items-center lg:items-start">
                    <h1 className="text-neutral-1 text-2xl md:text-3xl lg:text-6xl font-bold font-gill-sans leading-tight mb-4 max-w-3xl">
                        {title}
                    </h1>
                    <p className="text-neutral-1/90 text-sm md:text-base lg:text-lg max-w-xl mb-12 font-gill-sans leading-relaxed">
                        {subTitle}
                    </p>
                </div>

                {/* Booking Form */}
                <div className="absolute bottom-20 left-0 right-0 z-20 px-16">
                    <div className="max-w-7xl bg-neutral-1 shadow-lg rounded-4xl overflow-hidden">
                        <div className="grid grid-cols-[1fr_1fr_1fr_auto]">
                            {/* Check-in */}
                            <div className="flex flex-col justify-center px-6 sm:px-8 py-5 border-b sm:border-b-0 sm:border-r border-gray-200">
                                <label className="text-sm tracking-[0.15em] uppercase text-neutral-11 mb-1.5">
                                    Check-In
                                </label>
                                <input
                                    type="date"
                                    value={checkIn}
                                    onChange={(e) => setCheckIn(e.target.value)}
                                    className="text-sm text-gray-500 bg-transparent outline-none cursor-pointer w-full"
                                />
                            </div>

                            {/* Check-out */}
                            <div className="flex flex-col justify-center px-6 sm:px-8 py-5 border-b sm:border-b-0 lg:border-r border-gray-200">
                                <label className="text-sm tracking-[0.15em] uppercase text-neutral-11 mb-1.5">
                                    Check-Out
                                </label>
                                <input
                                    type="date"
                                    value={checkOut}
                                    onChange={(e) => setCheckOut(e.target.value)}
                                    className="text-sm text-gray-500 bg-transparent outline-none cursor-pointer w-full"
                                />
                            </div>

                            {/* Room category */}
                            <div className="relative flex flex-col justify-center px-6 sm:px-8 py-5 border-b lg:border-b-0 lg:border-r border-gray-200">
                                <label className="text-sm tracking-[0.15em] uppercase text-neutral-11 mb-1.5">
                                    Room Category
                                </label>
                                <div className="flex items-center justify-between">
                                    <select
                                        value={category}
                                        onChange={(e) => setCategory(e.target.value)}
                                        className="text-sm text-gray-500 bg-transparent outline-none cursor-pointer appearance-none w-full pr-6"
                                    >
                                        <option value="Deluxe Room">Deluxe Room</option>
                                        <option value="Superior Room">Superior Room</option>
                                        <option value="Junior Suite">Junior Suite</option>
                                        <option value="Executive Suite">Executive Suite</option>
                                        <option value="Presidential Suite">Presidential Suite</option>
                                        {/* {roomCategories.map((cat) => (
                                    <option key={cat} value={cat}>
                                      {cat}
                                    </option>
                                  ))} */}
                                    </select>
                                    <ChevronDown
                                        className="absolute right-6 sm:right-8 w-4 h-4 text-gray-400 pointer-events-none"
                                        strokeWidth={1.5}
                                    />
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="flex items-center px-2 py-2">
                                <button className="bg-[#D4680A] text-white text-sm font-semibold cursor-pointer tracking-wide rounded-full px-5 py-1 hover:bg-[#b55a08] transition-colors duration-200 whitespace-nowrap h-full">
                                    Check Availability
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </main>
    );
}


// "use client";

// import { ChevronDown } from "lucide-react";
// import Image from "next/image";
// import { useState } from "react";

// export default function HeroSection() {
//   const [checkIn, setCheckIn] = useState("");
//   const [checkOut, setCheckOut] = useState("");
//   const [category, setCategory] = useState("");

//   return (
//     <main className="w-full bg-[#FBF0E7]">
//       {/* ─── Hero Section ─── */}
//       <section className="relative w-full h-[90vh] min-h-[560px] flex items-center overflow-hidden">
//         {/* Background Image */}
//         <Image
//           src="/goa_baech.jpg"
//           alt="Hero — Easy Stay Hotel"
//           fill
//           priority
//           className="object-cover object-center"
//         />

//         {/* Dark overlay — lighter to match Figma */}
//         <div className="absolute inset-0 bg-black/30 z-10" />

//         {/* Hero Text — left aligned */}
//         <div className="relative z-20 w-full px-16 flex flex-col items-start">
//           <h1 className="text-white text-5xl lg:text-6xl font-bold font-serif leading-tight mb-4 max-w-2xl">
//             Welcome to Easy Stay
//           </h1>
//           <p className="text-white/90 text-base lg:text-lg max-w-xl leading-relaxed">
//             Clean, comfortable rooms in prime locations — without the premium
//             price tag. Book direct and save up to 30%.
//           </p>
//         </div>

//         {/* ── Booking Bar — sits at bottom of hero ── */}
//         <div className="absolute bottom-0 left-0 right-0 z-20 px-16 translate-y-1/2">
//           <div className="max-w-5xl bg-white shadow-lg rounded-xl overflow-hidden">
//             <div className="grid grid-cols-[1fr_1fr_1fr_auto]">

//               {/* Check-In */}
//               <div className="flex flex-col justify-center px-8 py-5 border-r border-gray-200">
//                 <label className="text-[10px] tracking-[0.18em] uppercase text-gray-400 font-semibold mb-1">
//                   Check-In
//                 </label>
//                 <input
//                   type="date"
//                   value={checkIn}
//                   onChange={(e) => setCheckIn(e.target.value)}
//                   className="text-sm text-gray-600 bg-transparent outline-none cursor-pointer w-full"
//                 />
//               </div>

//               {/* Check-Out */}
//               <div className="flex flex-col justify-center px-8 py-5 border-r border-gray-200">
//                 <label className="text-[10px] tracking-[0.18em] uppercase text-gray-400 font-semibold mb-1">
//                   Check-Out
//                 </label>
//                 <input
//                   type="date"
//                   value={checkOut}
//                   onChange={(e) => setCheckOut(e.target.value)}
//                   className="text-sm text-gray-600 bg-transparent outline-none cursor-pointer w-full"
//                 />
//               </div>

//               {/* Room Category */}
//               <div className="relative flex flex-col justify-center px-8 py-5">
//                 <label className="text-[10px] tracking-[0.18em] uppercase text-gray-400 font-semibold mb-1">
//                   Room Category
//                 </label>
//                 <div className="flex items-center">
//                   <select
//                     value={category}
//                     onChange={(e) => setCategory(e.target.value)}
//                     className="text-sm text-gray-600 bg-transparent outline-none cursor-pointer appearance-none w-full pr-6"
//                   >
//                     <option value="">Select Category</option>
//                     <option value="Deluxe Room">Deluxe Room</option>
//                     <option value="Superior Room">Superior Room</option>
//                     <option value="Junior Suite">Junior Suite</option>
//                     <option value="Executive Suite">Executive Suite</option>
//                     <option value="Presidential Suite">Presidential Suite</option>
//                   </select>
//                   <ChevronDown
//                     className="absolute right-8 w-4 h-4 text-gray-400 pointer-events-none"
//                     strokeWidth={1.5}
//                   />
//                 </div>
//               </div>

//               {/* CTA — pill/rounded matching Figma */}
//               <div className="flex items-center px-2 py-2">
//                 <button className="bg-[#D4680A] text-white text-sm font-semibold tracking-wide rounded-full px-8 py-4 hover:bg-[#b55a08] transition-colors duration-200 whitespace-nowrap h-full">
//                   Check Availability
//                 </button>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Spacer so content below clears the overlapping booking bar */}
//       <div className="h-16" />
//     </main>
//   );
// }