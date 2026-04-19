import HeadingStyle from '@/components/(public)/Layout/headingStyle';
import Image from "next/image"
import Container from '@/components/ui/container';

const About = () => {
    return (
        <div>
            <section className="bg-[#FDFDFD] mb-6">
                <Container>

                    {/* Content */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-20">
                        {/* Text Section */}
                        <div className="flex-1">
                            <h3
                                className=" text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C] after:mt-2"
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
                        <div className=" ">
                            <Image
                                src="/public/about-banner.png"
                                alt="about-image"
                                // fill
                                width={300}
                                height={500}
                                className="h-44 md:h-54 lg:h-66 w-44 md:w-96 lg:w-96"
                                priority

                            />
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
}

export default About;