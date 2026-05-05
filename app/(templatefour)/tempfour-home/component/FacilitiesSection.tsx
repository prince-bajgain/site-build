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
    { icon: Wifi, label: "Free WiFi" },
    { icon: Waves, label: "Swimming Pool" },
    { icon: Heart, label: "SPA" },
    { icon: Dumbbell, label: "GYM / Fitness Center" },
    { icon: UtensilsCrossed, label: "Restaurant" },
];

export default function FacilitiesSection() {
    return (
        <section className="w-full bg-neutral-1 py-20 lg:py-24">
            <div className="max-w-[1180px] mx-auto ">

            {/* Heading */}
            <div className="text-center mb-10">
                <p className="text-[11px]  text-[#D4680A] uppercase mb-2">
                    World Class
                </p>

                <h3
                    className="text-2xl md:text-3xl font-bold text-neutral-11 mb-3 
                        after:content-[''] after:block after:w-14 after:h-[2px] 
                        after:bg-[#D4680A] after:mt-1 after:mx-auto font-gill-sans"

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
                            size={26}
                            className="text-[#C9960C] mb-3"
                            strokeWidth={1.5}
                        />

                        <span className="text-[12px] text-neutral-11">
                            {label}
                        </span>
                    </div>
                ))}
            </div>
            </div>
        </section>
    );
}