// import { Wifi, Waves, Heart, Dumbbell, UtensilsCrossed } from "lucide-react";
// import { LucideIcon } from "lucide-react";

// interface FacilitiesProps {
//     icon: LucideIcon;
//     label: string;
// }

// const facilities: FacilitiesProps[] = [
//     { icon: Wifi, label: "Free WiFi" },
//     { icon: Waves, label: "Swimming Pool" },
//     { icon: Heart, label: "SPA" },
//     { icon: Dumbbell, label: "GYM / Fitness Center" },
//     { icon: UtensilsCrossed, label: "Restaurant" },
// ];

// export default function FacilitiesSection() {
//     return (
//         <section className="w-full bg-himalyan-1 py-20 lg:py-24">
//             <div className="max-w-7xl mx-auto px-1 lg:px-2">

//                 {/* Header */}
//                 <div className="flex flex-col items-start text-start mb-14">
//                     <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-[#F5F3F2] mb-3 ">
//                         World Class
//                     </p>
//                     <h2
//                         style={{ fontFamily: "'Cormorant Garamond', serif" }}
//                         className="text-4xl md:text-5xl font-light text-[#F5F3F2] mb-4 leading-tight"
//                     >
//                         Facilities
//                     </h2>
//                 </div>

//                 {/* Grid */}
//                 <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
//                     {facilities.map(({ icon: Icon, label }, index) => (
//                         <div
//                             key={`${label}-${index}`}
//                             className="border border-white/10 bg-white/5 
//       flex flex-col items-center justify-center 
//       py-6 px-6 text-center"
//                         >
//                             <Icon
//                                 size={30}
//                                 className="text-[#F5F3F2] mb-3"
//                                 strokeWidth={1.5}
//                             />

//                             <span className="text-[14px] text-[#F5F3F2]">
//                                 {label}
//                             </span>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

import Image from 'next/image';
const facilities = [
  {
    id: 1,
    label: "Free WiFi",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <circle cx="12" cy="20" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 2,
    label: "Swimming Pool",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M2 12c.6.5 1.2 1 2.5 1C7 13 7 11 9.5 11s2.5 2 5 2 2.5-2 5-2 2.5 2 3 2.5" />
        <path d="M2 17c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 3 2.5" />
        <path d="M7 8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" />
        <path d="M7 8v3" />
      </svg>
    ),
  },
  {
    id: 3,
    label: "GYM/Fitness Center",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M6.5 6.5h1M16.5 6.5h1M6.5 17.5h1M16.5 17.5h1" />
        <rect x="7.5" y="5" width="9" height="14" rx="1" />
        <path d="M4 9v6M20 9v6" />
        <path d="M2 11v2M22 11v2" />
      </svg>
    ),
  },
  {
    id: 4,
    label: "Restaurant",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M12 2a7 7 0 0 1 7 7c0 4-3 6-3 6H8s-3-2-3-6a7 7 0 0 1 7-7z" />
        <path d="M8.5 14S7 16 7 18h10c0-2-1.5-4-1.5-4" />
        <path d="M9 22h6" />
        <path d="M12 14v8" />
      </svg>
    ),
  },
  {
    id: 5,
    label: "Spa & Wellness",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
];

export default function FacilitiesIconSection() {
  return (
    <section className="bg-neutral-2 py-20 lg:py-24">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            World Class
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-neutral-11 mb-0 leading-tight flex items-center justify-center"
          >
            Facilities
          </h2>

          {/* Decorative red SVG underline */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/line(2).png" alt="line" width={280} height={24} />
          </div>
        </div>

        {/* Facilities Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10">
          {facilities.map((facility) => (
            <div
              key={facility.id}
              className="flex flex-col items-center justify-center gap-5 py-12 px-6 text-center shadow-xl 
      transition-all duration-300 bg-white cursor-pointer"
            >
              <div className="text-neutral-11">
                {facility.icon}
              </div>

              <p
                className="text-[16px] text-neutral-11 font-light tracking-wide"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {facility.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}