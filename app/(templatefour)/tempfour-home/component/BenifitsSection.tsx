import React from "react";

const benefits = [
    {
        title: "Best Rate Guarantee",
        description:
            "Book directly with us and enjoy the lowest rates available, guaranteed. If you find a lower price, we'll match it.",
    },
    {
        title: "24/7 Concierge Service",
        description:
            "Our dedicated concierge team is available around the clock to arrange theatre tickets, restaurant reservations, and bespoke experiences.",
    },
    {
        title: "Complimentary Upgrades",
        description:
            "Loyalty members enjoy complimentary room upgrades, late checkout, and exclusive access to our private lounge.",
    },
    {
        title: "Personalised Experience",
        description:
            "From pillow preferences to dietary requirements, we remember every detail to tailor your stay perfectly.",
    },
    {
        title: "Wellness & Wellbeing",
        description:
            "Enjoy complimentary access to our spa facilities, morning yoga sessions, and a curated wellness minibar in every room.",
    },
    {
        title: "Prime Location",
        description:
            "Situated in the heart of Mayfair, steps away from Hyde Park, Bond Street, and London's finest cultural landmarks.",
    },
];

export default function BenefitsSection() {
    return (
        <section className="w-full bg-[#F4ECE4] py-20 lg:py-24">
            <div className="max-w-[1180px] mx-auto ">

                {/* Small Label */}
                <p className="text-center text-[13px] tracking-[0.22em] uppercase text-[#D4680A] font-medium mb-5">
                    Benefits
                </p>

                {/* Heading */}
                <h2 className="text-center text-[30px] lg:text-[40px] leading-none font-bold text-neutral-11 mb-16 font-playfair">
                    What makes us different
                </h2>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-10">

                    {benefits.map((benefit) => (
                        <div
                            key={benefit.title}
                            className="flex items-start gap-4"
                        >
                            {/* Orange Divider */}
                            <div className="w-[2px] h-[58px] bg-[#D4680A] mt-1 shrink-0" />

                            {/* Content */}
                            <div>
                                <h3 className="text-[20px] font-medium text-[#1D2433] mb-3 leading-none font-playfair">
                                    {benefit.title}
                                </h3>

                                <p className="text-[13px] leading-[24px] text-[#5B5B5B] max-w-[470px]">
                                    {benefit.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}