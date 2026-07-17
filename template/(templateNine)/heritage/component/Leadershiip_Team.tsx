import Container from '@/components/ui/container'
import { useTeams } from '@/hooks/public/about';
import Image from "next/image"


const LeaderShipTeam = () => {
    const { data: teams = [], isLoading } = useTeams();
    return (
        <div>
            {/* Leadership Team Section */}
            <section className="bg-background py-6 lg:py-10">
                <Container>
                    {/* Section Heading */}
                    <div className="text-center mb-12">
                        <p className="text-[12px] font-light tracking-[0.25em] text-secondary uppercase mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            Our People
                        </p>
                        <h3
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-[42px] lg:text-[62px] font-light text-accent leading-tight"
                        >
                            Leadership Team
                        </h3>

                        {/* Decorative red SVG underline */}
                        <div className="mt-2 w-full overflow-hidden flex items-center justify-center">
                            <Image src="/Line(2).png" unoptimized alt="line" width={324} height={24} />
                        </div>
                    </div>

                    {/* Team Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {isLoading ? (
                            Array.from({ length: 3 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="border border-neutral-1 shadow-sm overflow-hidden"
                                >
                                    <div className="relative h-74 bg-gray-200 animate-pulse" />
                                    <div className="p-6 text-center space-y-3 flex flex-col items-center">
                                        <div className="h-5 w-2/3 bg-gray-200 rounded animate-pulse" />
                                        <div className="h-3 w-1/2 bg-gray-200 rounded animate-pulse" />
                                    </div>
                                </div>
                            ))
                        ) : teams.length > 0 ? (
                            teams.map((member, index) => (
                                <div
                                    key={index}
                                    className="border border-neutral-1 shadow-sm overflow-hidden"
                                >
                                    <div className="relative h-74">
                                        <Image
                                            src={member.image}
                                            alt={member.name}
                                            unoptimized
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <div className="p-6 text-center">
                                        <h4
                                            className="text-xl font-bold text-accent mb-2 "
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        >
                                            {member.name}
                                        </h4>
                                        <p className="text-secondary text-sm tracking-wide "
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                            {member.position}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div
                                className='col-span-full text-lg text-center text-accent/70 font-light tracking-wide py-10'
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                No Team Members Available
                            </div>
                        )}
                    </div>
                </Container>
            </section>
        </div>
    )
}

export default LeaderShipTeam