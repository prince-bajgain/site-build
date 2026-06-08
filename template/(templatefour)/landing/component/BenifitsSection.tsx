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
        <section className="w-full bg-background py-20 lg:py-24">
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
                    {benefits.map((benefit) => (
                        <div key={benefit.title} className="flex items-start gap-5">

                            <div className="w-[2px] shrink-0 self-stretch bg-primary rounded-full" />

                            <div>
                                <h3
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-[22px] font-light text-foreground mb-3 leading-snug"
                                >
                                    {benefit.title}
                                </h3>
                                <p className="text-[14px] leading-[1.85] text-foreground/60 max-w-[480px]">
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