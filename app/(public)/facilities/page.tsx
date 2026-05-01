"use client"

import PageBanner from "@/components/(public)/PageBanner";
import Container from "@/components/ui/container";
import Image from "next/image";
import { useFacilitiesPage } from "@/hooks/public/facilities";
import { useEffect, useState } from "react";
import { Facility } from "@/schema/public/facilities";
import { FacilitySkeleton } from "@/components/(public)/loader/facilities";

const FacilitiesPage = () => {
    const { data: facilities, isLoading } = useFacilitiesPage();

    // minimum loading
    const [minLoading, setMinLoading] = useState(true);

    useEffect(() => {
        if (!isLoading) {
            const timer = setTimeout(() => {
                setMinLoading(false);
            }, 3000);

            return () => clearTimeout(timer);
        } else {
            setMinLoading(true);
        }
    }, [isLoading]);

    return (
        <div>
            {/* Hero Banner */}
            <PageBanner
                image="/public/about-banner.png"
                title="Facilities"
                name=""
            />

            {/* Facilities Section */}
            <section className="bg-[#FDF8EE] py-16">
                <Container>
                    {isLoading || minLoading ? (
                        <FacilitySkeleton />
                    ) : (
                        <div className="flex flex-col gap-12">
                            {facilities?.map((facility: Facility, index: number) => (
                                <div
                                    key={index}
                                    className={`flex flex-col md:flex-row justify-between items-center gap-8 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""
                                        }`}
                                >
                                    {/* Image */}
                                    <div className="w-full md:w-1/3 relative h-64 md:h-72 lg:h-80 overflow-hidden flex-shrink-0">
                                        <Image
                                            src={facility.image}
                                            alt={facility.name}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </div>

                                    {/* Text */}
                                    <div className="w-full md:w-1/2 flex flex-col gap-4">
                                        <h3
                                            className="relative text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-[2px] after:bg-[#C9960C]  after:mt-2"
                                            style={{ fontFamily: 'var(--font-cormorant)' }}
                                        >
                                            {facility.name}
                                        </h3>
                                        <p className="text-sm text-[#15395B] leading-relaxed">
                                            {facility.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                    )}
                </Container>
            </section>
        </div>
    );
};

export default FacilitiesPage;