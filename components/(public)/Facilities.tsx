import { Wifi, Waves, Heart, Dumbbell, UtensilsCrossed } from "lucide-react";

interface FacilitiesProps {
    icon: any;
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
        <div>

            {/* ── Facilities ── */}
            <section className="bg-primary-12 py-16 px-6 text-center">
                <p className="text-lg md:text-xl font-bold text-[#C9960C] uppercase mb-3">
                    World Class
                </p>
                <h3
                    className=" text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C] after:mt-2"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                    Facilities
                </h3>

                <div className="flex flex-wrap justify-center gap-x-14 gap-y-8 max-w-2xl mx-auto">
                    {facilities.map(({ icon: Icon, label }) => (
                        <div
                            key={label}
                            className="flex flex-col items-center gap-2.5 group cursor-default"
                        >
                            <div className="w-11 h-11 flex items-center justify-center text-[#C9960C] transition-transform group-hover:-translate-y-1 duration-200">
                                <Icon size={26} strokeWidth={1.4} />
                            </div>
                            <span className="text-[11px] tracking-wide font-light text-white/70 text-center">
                                {label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}