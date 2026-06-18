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
        <section className="w-full py-16">
            <div className="container mx-auto">
                <div className="flex flex-col text-center mb-14">
                    <div className="flex flex-col">
                        <span
                            className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase mb-3"
                            style={{ fontFamily: "var(--font-inter), sans-serif" }}
                        >
                            World Class
                        </span>
                        <h2
                            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-[#0d0d0d]"
                            style={{ fontFamily: "var(--font-inter), sans-serif" }}
                        >
                            Facilities
                        </h2>
                    </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {facilities_home_page.map((faclities: any) => (
                        <div
                            key={`${faclities.name}`}
                            className="border border-zinc-200 bg-background flex flex-col items-center justify-center py-14 px-6 text-center">
                            <Image
                                src={getImageUrl(faclities.image)}
                                alt={faclities.name}
                                width={60}
                                height={60}
                                className="text-primary mb-6"
                            />

                            <span className="text-base text-#F5F5F5 font-semibold">
                                {faclities.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}