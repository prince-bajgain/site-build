"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

export default function FacilitiesSection() {

    const { facilities_home_page } = useAppSelector((state) => state.websiteContent);

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    return (
        <section className="w-full py-16">
            <div className="container mx-auto">
                <div className="flex flex-col text-center mb-14">
                    <div className="flex flex-col">
                        <span
                            className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
                            style={fontStyle}
                        >
                            World Class
                        </span>
                        <h2
                            className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight leading-tight text-accent"
                            style={fontStyle}
                        >
                            Facilities
                        </h2>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                    {facilities_home_page.map((faclities: any) => (
                        <div
                            key={`${faclities.name}`}
                            className="bg-background shadow rounded-2xl flex flex-col items-center justify-center py-5 px-6 text-center">
                            <Image
                                src={getImageUrl(faclities.image)}
                                alt={faclities.name}
                                width={60}
                                height={60}
                                className="text-secondary mb-6"
                            />

                            <span className="text-base text-accent font-semibold">
                                {faclities.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}