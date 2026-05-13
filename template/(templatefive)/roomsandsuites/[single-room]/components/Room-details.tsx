"use client";

import {
  Waves,
  ParkingCircle,
  ShieldCheck,
  Dumbbell,
  Wind,
  Wine,
  LucideIcon,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

const iconMap = {
  Waves,
  ParkingCircle,
  ShieldCheck,
  Dumbbell,
  Wind,
  Wine,
} as const;

type IconKey = keyof typeof iconMap;

type Facility = {
  icon: IconKey;
  label: string;
};

type RoomDetailsProps = {
  roomNumber: string;
  guests: number;
  roomType: string;
  price: number;
  currency?: string;
  facilities?: Facility[];
  onContact?: () => void;
};

const defaultFacilities: Facility[] = [
  { icon: "Waves", label: "Infinity Pool" },
  { icon: "Dumbbell", label: "Private Gym" },
  { icon: "ParkingCircle", label: "Underground Parking" },
  { icon: "Wind", label: "Central Cooling" },
  { icon: "ShieldCheck", label: "24/7 Security" },
  { icon: "Wine", label: "Wine Cellar" },
];

export default function RoomDetails({
  roomNumber,
  guests,
  roomType,
  price,
  currency = "Rs",
  facilities = defaultFacilities,
  onContact,
}: RoomDetailsProps) {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <section className="w-full bg-white px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-1 flex-col gap-8">
          <div className="flex flex-col gap-1">
            <h1
              className="text-3xl font-light text-[#1a1a1a] sm:text-4xl"
              style={{
                fontFamily: "var(--font-cormorant)",
                letterSpacing: "-0.01em",
              }}
            >
              Room {roomNumber}
            </h1>
            <p
              className="text-sm font-light text-[#888]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              {guests} Guest
              <span className="mx-2 text-[#ccc]">·</span>
              {roomType}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2
              className="text-base font-normal text-[#1a1a1a]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Facilities
            </h2>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {facilities.map(({ icon, label }) => {
                const Icon: LucideIcon = iconMap[icon];
                return (
                  <div key={label} className="flex items-center gap-3">
                    <Icon size={20} strokeWidth={1.5} className="shrink-0" />
                    <span
                      className="text-sm font-light"
                      style={{ fontFamily: "var(--font-manrope)" }}
                    >
                      {label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="w-full rounded-none border border-[#e8e5e0] p-6 lg:w-95 lg:shrink-0">
          <p
            className="mb-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#999]"
            style={{ fontFamily: "var(--font-manrope)" }}
          >
            Total Price
          </p>
          <p
            className="mb-6 text-3xl font-light text-[#1a1a1a] sm:text-4xl"
            style={{
              fontFamily: "var(--font-cormorant)",
              letterSpacing: "-0.01em",
            }}
          >
            {currency} {price.toLocaleString()}/night
          </p>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => router.push(`${pathname}/booking`)}
              className="w-full bg-[#1a1a1a] py-3.5 text-[11px] font-medium uppercase cursor-pointer tracking-[0.18em] text-white transition-colors duration-200 hover:bg-[#C9960C]"
              style={{ fontFamily: "var(--font-manrope)" }}
            >
              Book Now
            </button>
            <button
              onClick={onContact}
              className="w-full border border-[#e8e5e0] py-3.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#555] transition-colors duration-200 hover:border-[#1a1a1a] hover:text-[#1a1a1a]"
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
