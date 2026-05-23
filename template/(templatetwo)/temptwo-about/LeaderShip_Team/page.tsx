import Image from "next/image";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] })

const team = [
    {
        id: 1,
        name: "Sir Richard Ashford",
        role: "CEO & FOUNDER",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    },
    {
        id: 2,
        name: "Sir Richard Ashford",
        role: "CEO & FOUNDER",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80",
    },
    {
        id: 3,
        name: "Sir Richard Ashford",
        role: "CEO & FOUNDER",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
    },
];

export default function LeadershipTeamSection() {
    return (
        <section className="bg-neutral-1 py-16 lg:py-20 ">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-10">
                    <p className={` ${inter.className}  text-[12px] font-semibold tracking-[0.22em] uppercase text-[#594F46] mb-4 ml-2`}>
                        What We Believe
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-[#463F37] leading-tight ml-2 "
                    >
                        Our Core Values
                    </h2>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ml-2">
                    {team.map((member) => (
                        <div key={member.id} className="flex flex-col group cursor-pointer">

                            {/* Photo */}
                            <div
                                className="relative w-full overflow-hidden mb-5"
                                style={{ height: "420px" }}
                            >
                                <Image
                                    src={member.image}
                                    alt={member.name}
                                    fill
                                    className="object-cover object-top transition-transform duration-700 ease-in-out group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                            </div>

                            {/* Info */}
                            <div>
                                <h3
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-2xl font-light text-[#463F37] mb-1"
                                >
                                    {member.name}
                                </h3>
                                <p className={` ${inter.className}  text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6F6357]`}>
                                    {member.role}
                                </p>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}