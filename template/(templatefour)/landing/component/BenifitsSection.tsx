"use client"

import { useAppSelector } from "@/store/hooks";

export default function BenefitsSection() {
    const { benefits: reduxBenefits } = useAppSelector(
        (state) => state.websiteContent,
    );

    const benefits =
        reduxBenefits.length > 0
            ? (reduxBenefits as Array<{ title: string; description: string }>)
            : [];


    return (
        <section className="w-full bg-background py-12 lg:py-24 ">
            <div className="max-w-7xl mx-auto ">
                <p className="text-[15px] text-center  uppercase text-primary font-medium mb-3">
                    Benefits
                </p>
                <h2
                    className="text-4xl sm:text-3xl lg:text-4xl text-foreground mb-6 font-bold text-center "
                    style={{ fontFamily: 'var(--font-gill-sans)' }}
                >
                    What makes us different
                </h2>


                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-12">
                    {benefits.length > 0 ? (
                        benefits.slice(0, 6).map((benefit: any) => (
                            <div
                                key={benefit.id}
                                className="flex flex-col items-center lg:items-start text-center lg:text-left border-l-0 lg:border-l-2 border-primary pt-6 lg:pt-2 lg:pl-7 py-2"
                            >
                                <div className="w-0.5 h-16 md:h-auto shrink-0 bg-primary rounded-full" />

                                <div>
                                    <h3
                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        className="text-[22px] font-light text-foreground mb-3 leading-snug"
                                        dangerouslySetInnerHTML={{
                                            __html: benefit?.name || "",
                                        }}
                                    />

                                    <p
                                        className="text-[14px] leading-[1.85] text-foreground/60 max-w-[480px] mx-auto md:mx-0"
                                        dangerouslySetInnerHTML={{
                                            __html: benefit?.description || "",
                                        }}
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex items-center justify-center min-h-64 py-20">
                            <p
                                className="text-lg font-light text-black"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                No benefits available
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}