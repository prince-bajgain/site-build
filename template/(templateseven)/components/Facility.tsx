"use client"

import { useAppSelector } from "@/store/hooks";
import Image from "next/image";
import { getImageUrl } from "@/utils/getImageUrl";

export default function FacilitiesSection() {
    const { facilities_home_page, status } = useAppSelector((state) => state.websiteContent);

    const fontStyle = {
        fontFamily: "Arial, sans-serif",
        fontWeight: 400,
        fontStyle: "normal",
    };

    if (status === "loading") {
        return (
            <section className="w-full py-16 animate-pulse">
                <div className="container mx-auto">
                    <div className="flex flex-col text-center mb-14">
                        <div className="flex flex-col items-center">
                            <div className="h-4 bg-slate-200 rounded w-24 mb-3" />
                            <div className="h-8 bg-slate-200 rounded w-48" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div
                                key={i}
                                className="bg-white shadow rounded-2xl flex flex-col items-center justify-center py-8 px-6 text-center border border-slate-100"
                            >
                                <div className="w-[60px] h-[60px] bg-slate-200 rounded-full mb-6 shrink-0" />
                                <div className="h-4 bg-slate-200 rounded w-2/3" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }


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
                    {facilities_home_page.map((faclities: any, index: number) => (
                        <div
                            key={faclities.id ? `facility-${faclities.id}` : `facility-${index}-${faclities.name}`}
                            className="bg-background shadow rounded-2xl flex flex-col items-center justify-center py-5 px-6 text-center">
                            {faclities.image ? (
                                <div 
                                    style={{
                                        maskImage: `url(${getImageUrl(faclities.image)})`,
                                        WebkitMaskImage: `url(${getImageUrl(faclities.image)})`,
                                        maskSize: "contain",
                                        WebkitMaskSize: "contain",
                                        maskRepeat: "no-repeat",
                                        WebkitMaskRepeat: "no-repeat",
                                        maskPosition: "center",
                                        WebkitMaskPosition: "center",
                                    }}
                                    className="w-[60px] h-[60px] bg-secondary mb-6 shrink-0"
                                />
                            ) : (
                                <div className="w-[60px] h-[60px] bg-secondary/10 rounded-full flex items-center justify-center mb-6 shrink-0" />
                            )}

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