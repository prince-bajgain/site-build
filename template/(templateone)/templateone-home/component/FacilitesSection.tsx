"use client"

import { useAppSelector } from "@/store/hooks";
import { Wifi, Waves, Heart, Dumbbell, UtensilsCrossed } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface FacilitiesProps {
    icon: LucideIcon;
    label: string;
}

const facilities: FacilitiesProps[] = [
    { icon: Wifi, label: "Free WiFi" },
    { icon: Waves, label: "Swimming Pool" },
    { icon: Heart, label: "SPA" },
    { icon: Dumbbell, label: "GYM / Fitness Center" },
    { icon: UtensilsCrossed, label: "Restaurant" },
];

export default function FacilitiesSection() {

    const { facilities_home_page } = useAppSelector((state) => state.websiteContent);

    return (
        <section className="w-full bg-foreground py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-1 lg:px-2">

             {/* Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-[14px] font-bold tracking-[0.22em] uppercase mb-5 text-primary">
            World Class 
          </p>
          <h2
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl md:text-5xl font-light text-neutral-1 mb-4 leading-tight"
          >
            Facilities
          </h2>
          <span className="block w-16 h-[2px] bg-primary" />
        </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {facilities.map(({ icon: Icon, label }, index) => (
                    <div
                        key={`${label}-${index}`}
                        className="border border-foreground/95 bg-foreground/95 
      flex flex-col items-center justify-center 
      py-6 px-6 text-center"
                    >
                        <Icon
                            size={30}
                            className="text-primary mb-3"
                            strokeWidth={1.5}
                        />

                        <span className="text-[14px] text-neutral-1">
                            {label}
                        </span>
                    </div>
                ))}
            </div>
            </div>
        </section>
    );
}