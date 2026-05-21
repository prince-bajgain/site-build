import { Check } from "lucide-react";

const plans = [
    {
        id: "starter",
        name: "Starter",
        price: "Rs 20,000",
        tagline: "Best for Small Hotels",
        features: [
            "Basic hotel website",
            "Up to 10 rooms",
            "Online booking form",
            "Email Support",
            "Subdomain Hosting",
        ],
        featured: false,
        cta: "Get Started",
    },
    {
        id: "professional",
        name: "Professional",
        price: "Rs 35,000",
        tagline: "Best for Medium Hotels",
        features: [
            "Everything is starter",
            "Unlimited Rooms",
            "Advanced Analytics",
            "Custom Domain",
            "Priority Support",
        ],
        featured: true,
        cta: "Your Current Plan",
    },
    {
        id: "enterprise",
        name: "Enterprise",
        price: "Rs 60,000",
        tagline: "Best for Large Hotels",
        features: [
            "Everything in Pro",
            "Multi-property support",
            "neutral-1-label branding",
            "Dedicated account manager",
            "Custom integrations",
        ],
        featured: false,
        cta: "Get Started",
    },
];

export default function PricingPage() {
    return (
        <main className="bg-neutral-2">
            <div className="max-w-7xl w-full mx-auto">

                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-neutral-11 mb-1">
                        Choose your plan
                    </h1>
                    <p className="text-[15px] text-neutral-9">
                        Scale your hotel&apos;s online presence with the right tools for your business.
                    </p>
                </div>

                {/* Plans Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {plans.map((plan) => (
                        <div
                            key={plan.id}
                            className={`group flex flex-col p-8 transition-colors duration-300 rounded-sm border border-gray-200 bg-neutral-1 text-neutral-11 hover:bg-primary-6 hover:text-neutral-1`}
                        >
                            {/* Plan Name */}
                            <h2 className="text-[24px] font-semibold mb-4 transition-colors duration-300 group-hover:text-neutral-1">
                                {plan.name}
                            </h2>

                            {/* Price */}
                            <p
                                className="text-5xl font-bold mb-3 transition-colors duration-300 group-hover:text-neutral-1"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                {plan.price}
                            </p>

                            {/* Tagline */}
                            <p className="text-[16px] mb-8 text-neutral-500 transition-colors duration-300 group-hover:text-purple-200">
                                {plan.tagline}
                            </p>

                            {/* Features */}
                            <ul className="flex flex-col gap-4 mb-10 flex-1">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-3">
                                        <span
                                            className="w-[22px] h-[22px] rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 bg-primary-6 text-neutral-1 group-hover:bg-neutral-1 group-hover:text-primary-6"
                                        >
                                            <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                        </span>

                                        <span className="text-[14px] text-neutral-700 transition-colors duration-300 group-hover:text-neutral-1">
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <button
                                className="w-full py-3 text-[17px] font-medium transition-all duration-300 cursor-pointer rounded-sm bg-primary-6 text-neutral-1 group-hover:bg-neutral-1 group-hover:text-primary-6"
                            >
                                {plan.featured ? plan.cta : `✓ ${plan.cta}`}
                            </button>
                        </div>
                    ))}
                </div>

                {/* Footer note */}
                <p className="text-[15px] text-neutral-11 mt-6">
                    Need a tailored plan? Talk to our team — we&apos;ll build something that fits your property.
                </p>

            </div>
        </main>
    );
}