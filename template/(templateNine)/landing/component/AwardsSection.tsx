import { Award } from "lucide-react";

interface AwardsProps {
    title: string;
    description: string;
}

const awards: AwardsProps[] = [
    {
        title: "Best Luxury Hotel",
        description: "World Travel Awards",
    },
    {
        title: "Two Michelin Stars",
        description: "Michelin Guide",
    },
    {
        title: "Five Star Rating",
        description: "Forbes Travel Guide",
    },
    {
        title: "Hotel of the Year",
        description: "Condè Nast Traveler",
    },
];

export default function AwardsSection() {
    return (
        <section className="w-full bg-[#F4ECE4] py-20 lg:py-24  text-center">
            <div className="max-w-7xl mx-auto px-1 lg:px-2">

                {/* Header */}
                <div className="flex flex-col items-center text-center mb-12">
                    <p className="text-[14px] font-bold tracking-[0.22em] uppercase text-[#C9960C] mb-5">
                        Awards
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-[#0D2137] mb-4 leading-tight"
                    >
                        Awards & Recognition
                    </h2>
                    <span className="block w-16 h-[2px] bg-[#C9960C]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-3 ">
                    {awards.map((award) => (
                        <div
                            key={award.title}
                            className="flex flex-col items-center justify-center border bg-[#FBF0E7] border-[#F2E6C5] rounded-sm  mt-3 p-8 lg:p-12 gap-none"
                        >
                            <Award className="w-12 h-12 text-[#8F6B09] mb-6" strokeWidth={1} />
                            <h3 className="text-md md:text-lg font-bold text-[#8F6B09] mb-2" style={{ fontFamily: 'var(--font-cormorant)' }}>
                                {award.title}
                            </h3>
                            <p className="text-md md:text-[15px]  text-[#8F6B09] ">
                                {award.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}