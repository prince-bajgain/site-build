import Container from '@/components/ui/container'
import { useTeams } from '@/hooks/public/about';
import Image from "next/image"
import ContactSection from '../../landing/component/ContactSection';


const LeaderShipTeam = () => {
    const { data: teams = [] } = useTeams();
    return (
        <div>
            {/* Leadership Team Section */}
            <section className="bg-neutral-2 py-6 lg:py-10">
                <Container>
                    {/* Section Heading */}
                    <div className="text-center mb-12">
                        <p className="text-[12px] font-light tracking-[0.25em] text-light-4 uppercase mb-2"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        >
                            Our People
                        </p>
                        <h3
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            className="text-[42px] lg:text-[62px] font-light text-neutral-11 leading-tight"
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
                        {teams.length > 0 ? (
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
                                            className="text-xl font-bold text-neutral-11 mb-2 "
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        >
                                            {member.name}
                                        </h4>
                                        <p className="text-light-4 text-sm tracking-wide "
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                            {member.position}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div
                                className='col-span-full text-lg text-center text-neutral-11 font-light tracking-wide py-10'
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                No Team Members Available
                            </div>
                        )}
                    </div>
                </Container>
            </section>
            <ContactSection/>
        </div>
    )
}

export default LeaderShipTeam