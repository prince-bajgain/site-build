import Image from "next/image";
import { Inter } from "next/font/google";
import { useTeams } from "@/hooks/public/about";

const inter = Inter({ subsets: ["latin"] })



export default function LeadershipTeamSection() {
    const { data: teamsData } = useTeams();

    return (
        <section className="bg-neutral-1 py-16 lg:py-20 min-h-125">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-10">
                    <p className={` ${inter.className}  text-[12px] font-semibold tracking-[0.22em] uppercase text-[#594F46] mb-4 `}>
                        Our People
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-[#463F37] leading-tight  "
                    >
                        Leadership Team
                    </h2>
                </div>

                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamsData && teamsData.length > 0 ? (
                        teamsData.map((member) => (
                            <div key={member.id} className="flex flex-col group cursor-pointer">
                                {/* Photo */}
                                <div
                                    className="relative w-full overflow-hidden mb-5"
                                    style={{ height: "420px" }}
                                >
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        unoptimized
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

                                    <p
                                        className={`${inter.className} text-[11px] font-semibold tracking-[0.18em] uppercase text-[#6F6357]`}
                                    >
                                        {member.position}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex items-center min-h-56 justify-center py-20">
                            <p className="text-lg text-[#6F6357] font-light sm:text-lg"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                No team members available
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}