"use client"

import FacilitiesSectionSkeleton from "@/components/template-one/skeleton/Facilities";
import { Facility } from "@/schema/public/facilities";
import { useAppSelector } from "@/store/hooks";
import { getImageUrl } from "@/utils/getImageUrl";
import { Wifi, Waves, Heart, Dumbbell, UtensilsCrossed } from "lucide-react";
import { LucideIcon } from "lucide-react";
import Image from "next/image";



export default function FacilitiesSection() {

    const { facilities_home_page, status } = useAppSelector((state) => state.websiteContent);

    if (status === 'loading') {
      return  <FacilitiesSectionSkeleton />
    }

    return (
        <section className="w-full bg-primary py-20 lg:py-24">
            <div className="container mx-auto">
                <div className="flex flex-col items-center text-center mb-14">
                    <p className="text-[14px] font-bold tracking-widest uppercase mb-5 text-secondary">
                        World Class
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-background mb-4 leading-tight"
                    >
                        Facilities
                    </h2>
                    <span className="block w-16 h-0.5 bg-secondary" />
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
                    {facilities_home_page && facilities_home_page.length > 0 ? (
                        facilities_home_page?.slice(0, 5).map((faclities: any, index: number) => (
                            <div
                                key={index}
                                className="border border-background/10 bg-primary flex flex-col items-center justify-center py-6 text-center">
                                {/* <Icon
                                size={30}
                                className="text-primary mb-3"
                                strokeWidth={1.5}
                            /> */}
                                <Image
                                    src={getImageUrl(faclities.image)}
                                    alt={faclities.name}
                                    width={80}
                                    height={80}
                                    unoptimized
                                    className="text-primary mb-2"
                                />
                                <span className="text-[16px] text-background mb-4 font-light">
                                    {faclities.name}
                                </span>
                                <span className="text-[16px] text-background mb-4 font-light" dangerouslySetInnerHTML={{
                                    __html: faclities.discription || "",
                                }}>
                                    {/* {faclities.discription} */}
                                </span>
                            </div>
                        ))
                    ) : (
                       <div className="col-span-full">
                            <div className="col-span-full text-lg text-center text-background font-light tracking-wide py-10">
                            No Facilities Available
                        </div>
                       </div>
                    )}
                </div>
            </div>
        </section>
    );
}