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
    return (
        <section className="w-full bg-[#0B1F33] py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-1 lg:px-2">

            {/* Heading */}
            <div className="text-center mb-10">
                 <p className="text-[14px] font-bold tracking-[0.22em] uppercase text-[#C9960C] mb-5">
                    World Class
                </p>

                <h3
                    className="text-3xl sm:text-3xl lg:text-5xl font-bold text-neutral-1 mb-3 
                     "

                >
                    Facilities
                </h3>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                {facilities.map(({ icon: Icon, label }, index) => (
                    <div
                        key={`${label}-${index}`}
                        className="border border-white/10 bg-white/5 
      flex flex-col items-center justify-center 
      py-6 px-6 text-center"
                    >
                        <Icon
                            size={30}
                            className="text-[#C9960C] mb-3"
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