"use client"

import BenefitsSectionSkeleton from "@/components/template-four/Skeleton/Benifits";
import { useAppSelector } from "@/store/hooks";

export default function BenefitsSection() {
    const { benefits: reduxBenefits, status } = useAppSelector(
        (state) => state.websiteContent,
    );


    if (status === 'loading') {
        return <BenefitsSectionSkeleton />;
    }

    const benefits =
        reduxBenefits.length > 0
            ? (reduxBenefits as Array<{ title: string; description: string }>)
            : [];


    return (
        <section className="w-full bg-background py-12 lg:py-24 ">
            <div className="container mx-auto">
                <p className="text-[15px] text-left sm:text-center uppercase text-secondary font-medium mb-3">
                    Benefits
                </p>
                <h2
                    className="text-4xl sm:text-3xl lg:text-4xl text-accent mb-6 font-bold text-left sm:text-center "
                    style={{ fontFamily: 'var(--font-gill-sans)' }}
                >
                    What makes us different
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-10 md:gap-y-12">
                    {benefits.length > 0 ? (
                        benefits.slice(0, 6).map((benefit: any) => (
                            <div
                                key={benefit.id}
                                className="flex flex-col items-start text-left border-l-2 border-secondary pl-5 sm:pl-7 py-2"
                            >
                                <div>
                                    <h3
                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        className="text-lg md:text-[22px] font-light text-secondary mb-2 md:mb-3 leading-snug"
                                        dangerouslySetInnerHTML={{
                                            __html: benefit?.name || "",
                                        }}
                                    />

                                    <p
                                        className="text-[13px] md:text-[15px] leading-[1.7] md:leading-[1.85] text-accent max-w-[90%] sm:max-w-120"
                                        dangerouslySetInnerHTML={{
                                            __html: benefit?.description || "",
                                        }}
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex items-center justify-center min-h-48 md:min-h-64 py-14 md:py-20">
                            <p
                                className="text-base md:text-lg font-light text-black"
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