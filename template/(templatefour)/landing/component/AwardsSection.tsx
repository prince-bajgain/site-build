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
        <section className="w-full bg-background py-20 lg:py-24  text-center">
            <div className="max-w-7xl mx-auto ">

            <p className="text-[12px] font-medium  uppercase text-primary mb-4 font-georgia">
                AWARDS & RECOGNITION
            </p>
            <h2
                className="text-2xl sm:text-3xl lg:text-4xl text-foreground mb-6 font-bold text-center "
                style={{ fontFamily: 'var(--font-gill-sans)' }}
            >
                Awards & Recognition
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 ">
                {awards.map((award) => (
                    <div
                        key={award.title}
                        className="flex flex-col items-center justify-center border bg-background border-primary rounded-4xl  mt-3 p-8 lg:p-12 gap-none"
                    >
                        <Award className="w-12 h-12 text-primary mb-6" strokeWidth={1} />
                        <h3 className="text-md md:text-lg font-bold text-foreground mb-2" style={{ fontFamily: 'var(--font-cormorant)' }}>
                            {award.title}
                        </h3>
                        <p className="text-md md:text-[14px]  text-foreground/80 ">
                            {award.description}
                        </p>
                    </div>
                ))}
            </div>
            </div>

        </section>
    );
}