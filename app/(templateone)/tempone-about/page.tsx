"use client";

import { useEffect, useMemo, useState } from "react";
import CoreValues from "@/app/(public)/about/_component/CoreValues";
import LeaderShipTeam from "@/app/(public)/about/_component/LeaderShip-Team";
import { stats } from "@/app/(public)/about/types/type";
import HeadingStyle from "@/components/(public)/Layout/headingStyle";
import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import { getCurrentOrganization } from "@/services/auth/current-user.api";
import { getAboutUs } from "@/services/public/about.api";
import type { AboutUs } from "@/schema/public/about";

const AboutContent = () => {
    const [aboutUs, setAboutUs] = useState<AboutUs | null>(null);

    useEffect(() => {
        const fetchOrganization = async () => {
            try {
                const organizationResponse = await getCurrentOrganization();
                const domain = organizationResponse?.data?.domain?.domain;

                const aboutResponse = await getAboutUs(domain);
                setAboutUs(aboutResponse);
            } catch (error) {
                console.error("Failed to get current organization:", error);
            }
        };
        
        fetchOrganization();
    }, []);

    const aboutStats = useMemo(() => {
        if (!aboutUs) return stats;

        return [
            {
                number: String(aboutUs.team_member_counts ?? 0),
                label: "Team Members",
                suffix: "+",
            },
            {
                number: String(aboutUs.year_of_establishment ?? 0),
                label: "Years of Establishment",
                suffix: "",
            },
            {
                number: String(aboutUs.happy_guests_count ?? 0),
                label: "Happy Guests",
                suffix: "+",
            },
            {
                number: String(aboutUs.awards_count ?? 0),
                label: "Awards & Recognition",
                suffix: "+",
            },
        ];
    }, [aboutUs]);

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title={aboutUs?.banner_title || "About Us"}
                name={""}
            />

            <section className="bg-white mb-6">
                <Container>
                    {/* Heading */}
                    <div className="text-start mt-10">
                        <HeadingStyle
                            title={aboutUs?.banner_title || "About Us"}
                            style="text-lg text-[#09a9da] text-start mb-3"
                        />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-20">
                        {/* Text Section */}
                        <div className="flex-1">
                            <h3
                                className="text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#09a9da] after:mt-2"
                                style={{ fontFamily: "var(--font-cormorant)" }}
                            >
                                {aboutUs?.banner_title || "Our Story"}
                            </h3>

                            <p className="text-[#15395B] leading-relaxed mt-3">
                                {aboutUs?.title1 ||
                                    "Nestled in the heart of London&apos;s Mayfair, The Royal Hotel has been a beacon of sophistication since 1892. Our grand architecture, impeccable service, and attention to every detail create an unforgettable experience."}
                                {aboutUs?.title2 ? (
                                    <>
                                        <br />
                                        <br />
                                        {aboutUs.title2}
                                    </>
                                ) : null}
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

            {/* Statistics Section */}
            <section className="bg-primary-12 py-16 md:py-24">
                <Container>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                        {aboutStats.map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="flex justify-center items-baseline gap-1">
                                    <h4
                                        className="text-4xl md:text-5xl font-bold text-[#09a9da]"
                                        style={{ fontFamily: "var(--font-cormorant)" }}
                                    >
                                        {stat.number}
                                    </h4>
                                    {stat.suffix && (
                                        <span className="text-2xl md:text-3xl text-[#09a9da] font-bold">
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

            <CoreValues />
            <LeaderShipTeam />
        </div>
    );
};

export default AboutContent;