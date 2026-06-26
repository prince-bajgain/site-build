import { TeamSkeleton } from '@/components/(public)/loader/about';
import Container from '@/components/ui/container'
import { useTeams } from '@/hooks/public/about';
import Image from "next/image"
import ContactSection from '../../templateone-home/component/ContactSection';

const LeaderShipTeam = () => {

    const { data: teams = [], isLoading } = useTeams();


    return (
        <div>
            {/* Leadership Team Section */}
            <section className="bg-background py-16 md:py-24">
                <Container>
                    {/* Section Heading */}
                    <div className="text-center mb-10">
                        <p className="text-sm font-bold text-primary uppercase mb-2">
                            Our People
                        </p>
                        <h3
                            className="relative text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-0.5 after:bg-primary  after:mt-2 after:mx-auto"
                            style={{ fontFamily: 'var(--font-cormorant)' }}
                        >
                            Leadership Team
                        </h3>
                    </div>

                    {/* Team Cards */}
                    {isLoading ? <TeamSkeleton /> : (

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {
                                teams?.length > 0 ? teams?.slice(0, 3)?.map((member, index) => (
                                    <div
                                        key={index}
                                        className="border border-primary bg-background rounded-sm overflow-hidden"
                                    >
                                        <div className="relative h-64">
                                            <Image
                                                src={member.image}
                                                alt={member.name}
                                                fill
                                                unoptimized
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="p-6 text-center">
                                            <h4
                                                className="text-xl font-bold text-primary mb-2"
                                                style={{ fontFamily: 'var(--font-cormorant)' }}
                                            >
                                                {member.name}
                                            </h4>
                                            <p className="text-primary text-sm uppercase tracking-wide">
                                                {member.position}
                                            </p>
                                        </div>
                                    </div>
                                )) :
                                    <div className="col-span-full">
                                        <div className="col-span-full text-lg text-center text-primary/80 font-light tracking-wide py-10">
                                            No Team Members Available
                                        </div>
                                    </div>
                            }
                        </div>
                    )}
                </Container>
            </section>
            <ContactSection />
        </div>
    )
}

export default LeaderShipTeam


