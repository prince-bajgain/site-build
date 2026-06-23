"use client"

import { useAppSelector } from "@/store/hooks";
import { Wifi, Waves, Heart, Dumbbell, UtensilsCrossed } from "lucide-react";
import { LucideIcon } from "lucide-react";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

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
                <div className="flex flex-col items-start text-start mb-14">
                    <p className="text-[13px] font-medium tracking-[0.22em] uppercase text-background mb-3 ">
                        World Class
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-background mb-4 leading-tight"
                    >
                        Facilities
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {facilities_home_page.map((faclities: any) => (
                        <div
                            key={`${faclities.name}`}
                            className="border border-background/10 bg-background/5 
      flex flex-col items-center justify-center 
      py-6 px-6 text-center"
                        >
                            <Image
                                src={getImageUrl(faclities.image)}
                                alt={faclities.name}
                                width={60}
                                height={60}
                                className="text-primary mb-2"
                            />

                            <span className="text-[14px] text-background"
                                dangerouslySetInnerHTML={{
                                    __html: faclities.name || "",
                                }}
                            >
                                {/* {faclities.name} */}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}