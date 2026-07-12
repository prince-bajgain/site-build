"use client";

import Image from "next/image";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { useRouter } from "next/navigation";

const RoomSection = () => {
  const router = useRouter();
  const { room_types, status } = useAppSelector((state) => state.websiteContent);

  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p
            className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2 flex items-center justify-center"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Accommodations
          </p>

          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-5xl md:text-6xl font-light text-accent mb-0 leading-tight flex items-center justify-center"
          >
            Rooms & Suites
          </h2>

          {/* Decorative line */}
          <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
            <Image src="/Line(2).png" unoptimized alt="line" width={280} height={24} />
          </div>
        </div>

        {/* Loading skeleton */}
        {status === "loading" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="overflow-hidden bg-neutral-1 animate-pulse">
                <div className="h-80 w-full bg-neutral-3" />
                <div className="p-6 space-y-3">
                  <div className="h-8 bg-neutral-3 rounded w-2/3" />
                  <div className="h-4 bg-neutral-3 rounded w-full" />
                  <div className="h-4 bg-neutral-3 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Cards */}
        {status !== "loading" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
            {room_types.length > 0 ? (
              room_types.map((room) => (
                <div
                  key={room.id}
                  className="shadow-sm hover:shadow-lg transition overflow-hidden bg-white"
                >
                {/* Image */}
                <div className="relative h-80 w-full cursor-pointer"
                  onClick={() => router.push(`/hotelrooms?category=${encodeURIComponent(room.name.toUpperCase())}`)}>
                  <Image
                    src={getImageUrl(room?.image ?? "/room.jpg")}
                    alt={room.name}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-2xl md:text-3xl font-light mb-3 text-accent"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {room.name}
                  </h3>

                  {/* <p
                    className="text-sm text-neutral-9 mb-4"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {room?.amenities?.map((amenity) => amenity.name).join(" &nbsp; | &nbsp; ")}
                  </p> */}

                  <p
                    className="text-secondary font-light tracking-wide"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    FROM ${room?.starting_price}/NIGHT
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
              <p className="text-center text-accent">No room types available</p>
            </div>
          )
          }
          </div>
        )}

      </div>
    </section>
  );
};

export default RoomSection;