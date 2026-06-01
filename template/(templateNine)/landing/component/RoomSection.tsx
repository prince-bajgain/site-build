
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