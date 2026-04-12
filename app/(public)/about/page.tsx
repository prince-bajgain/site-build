import HeadingStyle from '@/components/(public)/Layout/headingStyle';
import PageBanner from '@/components/(public)/PageBanner'
import Container from '@/components/ui/container'
import Image from "next/image";

const About = () => {
    const stats = [
        { number: "20", label: "Team Members", suffix: "+" },
        { number: "2026", label: "Years of Establishment", suffix: "" },
        { number: "400", label: "Happy Guests", suffix: "+" },
        { number: "50", label: "Awards & Recognition", suffix: "+" },
    ];


    const values = [
        {
            title: "Passion",
            description:
                "Every detail is perfected with passion, from the thread count of our linens to the arrangement of fresh flowers in every room.",
        },
        {
            title: "Integrity",
            description:
                "We honor the art of classic hospitality with unwavering integrity, earning the trust of generations of guests.",
        },
        {
            title: "Excellence",
            description:
                "Our pursuit of excellence is relentless — we don't settle until every guest's experience surpasses their expectations.",
        },
    ];

    const team = [
        { name: "Sir Richard Ashford", role: "Chairman & Owner", image: "/public/team-1.png" },
        { name: "Sir Richard Ashford", role: "Chairman & Owner", image: "/public/team-2.png" },
        { name: "Sir Richard Ashford", role: "Chairman & Owner", image: "/public/team-3.png" },
    ];

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="About Us" name={''} />

            <section className="bg-white mb-6">
                <Container>
                    {/* Heading */}
                    <div className="text-start mt-10">
                        <HeadingStyle
                            title="About Us"
                            style="text-lg text-[#C9960C]  text-start mb-3"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col md:flex-row items-center gap-100">
                        {/* Text Section */}
                        <div className="flex-1">
                            <h3
                                className="relative text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C] after:mt-2"
                                style={{ fontFamily: 'var(--font-cormorant)' }}
                            >
                                Our Story
                            </h3>

                            <p className="text-[#15395B] leading-relaxed mt-3">
                                Nestled in the heart of London's Mayfair, The Royal Hotel has been a beacon of sophistication since
                                1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable
                                experience.
                                <br /><br />
                                From our Michelin-starred restaurant to our world-class spa, every moment at The Royal is designed to
                                exceed your expectations. We've hosted royalty, dignitaries, and discerning travelers from around the
                                globe.
                            </p>
                        </div>
                        {/* Image Section */}
                        <div className="flex-1 relative h-64  md:h-40 lg:h-66 overflow-hidden">
                            <Image
                                src="/public/about-banner.png"
                                alt="about-image"
                                height={500}
                                width={500}
                                unoptimized
                                className="object-cover w-100 h-44 md:h-54 lg:h-66"
                                priority

                            />
                        </div>
                    </div>
                </Container>
            </section>

            {/* Statistics Section */}
            <section className="bg-primary-12 py-16 md:py-24">
                <Container>
                    <div className="grid grid-cols-2 bor md:grid-cols-4 gap-8 md:gap-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="flex justify-center items-baseline gap-1">
                                    <h4
                                        className="text-4xl md:text-5xl font-bold text-[#C9960C]"
                                        style={{ fontFamily: 'var(--font-cormorant)' }}
                                    >
                                        {stat.number}
                                    </h4>
                                    {stat.suffix && (
                                        <span className="text-2xl md:text-3xl text-[#C9960C] font-bold">
                                            {stat.suffix}
                                        </span>
                                    )}
                                </div>
                                <p className="text-neutral-5 text-sm md:text-base mt-2">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Core Values Section */}
            <section className="bg-[#FDF8EE] py-16 md:py-24">
                <Container>
                    {/* Section Heading */}
                    <div className="text-center mb-10">
                        <p className="text-sm font-bold text-[#C9960C] uppercase mb-2">
                            What We Believe
                        </p>
                        <h3
                            className="relative text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C]  after:mt-2 after:mx-auto"
                            style={{ fontFamily: 'var(--font-cormorant)' }}
                        >
                            Our Core Values
                        </h3>
                    </div>

                    {/* Values Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="border border-[#C9960C]/30 bg-white rounded-sm px-8 py-10 text-center"
                            >
                                <h4
                                    className="text-xl font-bold text-[#8F6B09] mb-4"
                                    style={{ fontFamily: 'var(--font-cormorant)' }}
                                >
                                    {value.title}
                                </h4>
                                <p className="text-[#AB800A] text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Leadership Team Section */}
            <section className="bg-white py-16 md:py-24">
                <Container>
                    {/* Section Heading */}
                    <div className="text-center mb-10">
                        <p className="text-sm font-bold text-[#C9960C] uppercase mb-2">
                            Our People
                        </p>
                        <h3
                            className="relative text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C]  after:mt-2 after:mx-auto"
                            style={{ fontFamily: 'var(--font-cormorant)' }}
                        >
                            Leadership Team
                        </h3>
                    </div>

                    {/* Team Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {team.map((member, index) => (
                            <div
                                key={index}
                                className="border border-[#D5D7DA] text-center overflow-hidden"
                            >
                                {/* Member Image */}
                                <div className="relative w-full h-64 overflow-hidden">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        unoptimized
                                        className="object-cover"
                                    />
                                </div>

                                {/* Member Info */}
                                <div className="py-4 px-4">
                                    <h5
                                        className="text-xl font-bold text-primary-12"
                                        style={{ fontFamily: 'var(--font-cormorant)' }}
                                    >
                                        {member.name}
                                    </h5>
                                    <p className="text-sm text-primary-12 mt-1">{member.role}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}

export default About;