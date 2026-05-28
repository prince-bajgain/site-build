// "use client";

// import React from "react";
// import Image from "next/image";
// import { Inter } from "next/font/google";
// const inter = Inter({ subsets: ["latin"] })

// const rooms = [
//   {
//     id: 1,
//     name: "Presidential Villa",
//     amenities: [
//       "Wifi",
//       "Hair dryer",
//       "Wardrobe",
//       "Air Conditioning",
//       "Hot Shower",
//     ],
//     price: "FROM: $1,200/NIGHT",
//     image:
//       "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1400&q=80",
//     layout: "wide",
//   },
//   {
//     id: 2,
//     name: "Premium Suite",
//     amenities: [
//       "Wifi",
//       "Hair dryer",
//       "Wardrobe",
//       "Air Conditioning",
//       "Hot Shower",
//     ],
//     price: "FROM: $1,700/NIGHT",
//     image:
//       "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=900&q=80",
//     layout: "half",
//   },
//   {
//     id: 3,
//     name: "Deluxe Room",
//     amenities: [
//       "Wifi",
//       "Hair dryer",
//       "Wardrobe",
//       "Air Conditioning",
//       "Hot Shower",
//     ],
//     price: "FROM: $3,000/NIGHT",
//     image:
//       "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=80",
//     layout: "half",
//   },
// ];

// function RoomCard({
//   room,
//   wide = false,
// }: {
//   room: (typeof rooms)[number];
//   wide?: boolean;
// }) {
//   return (
//     <div className="group cursor-pointer">

//       <div
//         className="relative overflow-hidden"
//         style={{ height: wide ? "490px" : "410px" }}
//       >
//         <Image
//           src={room.image}
//           alt={room.name}
//           fill
//           sizes={wide ? "100vw" : "50vw"}
//           className="object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-105"
//         />

//         <div className="absolute inset-0 bg-black/20" />
//       </div>

//       <div className="bg-[#F5F3F2] px-6 py-5">

//         {/* Room Name */}
//         <h3
//           style={{ fontFamily: "'Cormorant Garamond', serif" }}
//           className="text-[#463F37] text-3xl md:text-4xl font-light mb-3 leading-snug"
//         >
//           {room.name}
//         </h3>

//         {/* Amenities */}
//         <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-4">
//           {room.amenities.map((a, i) => (
//             <span
//               key={a}
//               className={`${inter.className} flex items-center gap-2 text-[#594F46] text-xs font-semibold uppercase tracking-[0.08em]`}
//             >
//               {i > 0 && <span className="text-[#594F46] font-bold">•</span>}
//               {a}
//             </span>
//           ))}
//         </div>

//         {/* Price */}
//         <p className={`${inter.className} text-[#6F6357] text-[12px] font-semibold tracking-[0.14em] uppercase`}>
//           {room.price}
//         </p>
//       </div>
//     </div>
//   );
// }

// const RoomSection = () => {
//   const wideRoom = rooms.find((r) => r.layout === "wide");
//   const halfRooms = rooms.filter((r) => r.layout === "half");

//   return (
//     <section className="bg-[#F5F3F2] py-10 lg:py-12 ">
//       <div className="max-w-7xl mx-auto">

//         {/* Header */}
//         <div className="flex flex-col items-start text-start mb-14">
//           <p className={`${inter.className} text-[13px] font-medium tracking-[0.22em] uppercase text-[#594F46] mb-3`}>
//             Accommodations
//           </p>

//           <h2
//             style={{ fontFamily: "'Cormorant Garamond', serif" }}
//             className="text-4xl md:text-5xl font-light text-[#463F37] leading-tight"
//           >
//             Rooms &amp; Suites
//           </h2>
//         </div>

//         <div className="flex flex-col gap-4">

//           {/* Wide Card */}
//           {wideRoom && <RoomCard room={wideRoom} wide />}

//           {/* Two Half Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             {halfRooms.map((room) => (
//               <RoomCard key={room.id} room={room} />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default RoomSection;

"use client";

import Image from "next/image";

const rooms = [
  {
    id: 1,
    title: "Standard Room",
    image: "/room.jpg",
    price: "$1500",
  },
  {
    id: 2,
    title: "Standard Room",
    image: "/room.jpg",
    price: "$1500",
  },
  {
    id: 3,
    title: "Standard Room",
    image: "/room.jpg",
    price: "$1500",
  },
];

const RoomSection = () => {
  return (
    <section className="bg-neutral-2 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Accommodations
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-neutral-11 mb-0 leading-tight flex items-center justify-center"
          >
            Rooms & Suites
          </h2>

          {/* Decorative line */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/line(2).png" alt="line" width={280} height={24} />
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">

          {rooms.map((room) => (
            <div
              key={room.id}
              className="shadow-sm hover:shadow-lg transition  overflow-hidden bg-neutral-1"
            >
              {/* Image */}
              <div className="relative h-80 w-full">
                <Image
                  src={room.image}
                  alt={room.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3
                  className="text-2xl md:text-3xl font-light mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {room.title}
                </h3>

                <p className="text-sm text-neutral-9 mb-4"
                 style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Wifi &nbsp; | &nbsp; Hair dryer &nbsp; | &nbsp; Wardrobe &nbsp; | &nbsp; Air Conditioning
                  <br />
                  Hot Shower
                </p>

                <p className="text-light-4 font-light tracking-wide"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  FROM {room.price}/NIGHT
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default RoomSection;