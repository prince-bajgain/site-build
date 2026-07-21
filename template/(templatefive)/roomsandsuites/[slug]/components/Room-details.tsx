"use client";

import RoomDetailsSkeleton from "@/components/template-five/skeleton/RoomDetails";
import { RoomDetailSchema } from "@/schema/public/room";
import { getRoomBySlug } from "@/services/public/room.api";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { z } from "zod";
type RoomDetail = z.infer<typeof RoomDetailSchema>;

interface RoomDetailProps {
  slug: string;
  rooms?: RoomDetail;
}


export default function RoomDetails({
  slug,
  rooms
}: RoomDetailProps) {
  const router = useRouter();

  const [room, setRoom] = useState<RoomDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setLoading(true);
        const res = await getRoomBySlug(slug);
        setRoom(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchRoom();
  }, [slug]);

  if (loading) {
    return <RoomDetailsSkeleton />;
  }

  return (
    <section className="w-full bg-white  py-10 lg:py-14">
      <div className="mx-auto flex container flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-1 flex-col gap-8">
          <div className="flex flex-col gap-1">
            <h1
              className="text-3xl font-light text-accent sm:text-4xl"
              style={{
                fontFamily: "var(--font-cormorant)",
                letterSpacing: "-0.01em",
              }}
            >
              {room?.name}
            </h1>
            <p
              className="text-sm font-light text-accent/60"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {room?.capacity} Guest
              <span className="mx-2 text-accent/40">·</span>
              {room?.room_type.name}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2
              className="text-base font-normal text-accent"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Facilities
            </h2>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {room?.facilities.map((facility) => {
                return (
                  <div key={facility.name} className="flex items-center gap-3">
                    <span
                      className="text-sm font-light"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {facility.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="w-full rounded-none border border-[#e8e5e0] p-6 lg:w-95 lg:shrink-0">
          <p
            className="mb-1 text-[10px] font-medium uppercase tracking-[0.18em] text-accent/60"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Total Price
          </p>
          <p
            className="mb-6 text-3xl font-light text-accent sm:text-4xl"
            style={{
              fontFamily: "var(--font-cormorant)",
              letterSpacing: "-0.01em",
            }}
          >
            Rs {room?.price.toLocaleString()}/night
          </p>


          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push(`/hotelrooms/${room?.slug}/booking`)}
              className="w-full bg-secondary py-3.5 text-[11px] font-medium uppercase cursor-pointer tracking-[0.18em] text-white transition-colors duration-200 hover:bg-secondary/90"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Book Now
            </button>
            <button
              className="w-full border border-[#e8e5e0] py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-accent/60 transition-colors duration-200 hover:border-primary hover:text-accent"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}