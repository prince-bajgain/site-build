import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] })

const values = [
    {
        title: "Passion",
        description:
            "Every detail is perfected with passion, from the thread count of our linens to the arrangement of fresh flowers in every room.",
    },
    {
        title: "Integrity",
        description:
            "We honor the art of classic hospitality with unwavering integrity, earning the trust of generations of guests.",
    },
    {
        title: "Excellence",
        description:
            "Our pursuit of excellence is relentless — we don't settle until every guest's experience surpasses their expectations.",
    },
];

export default function CoreValuesHimalaya() {
    return (
        <section className="bg-[#E7E3DF] py-16 lg:py-20 ">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-10">
                    <p className={` ${inter.className}  text-[12px] font-semibold tracking-[0.22em] uppercase text-[#594F46] mb-4 ml-2`}>
                        What We Believe
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-[#463F37] leading-tight ml-2"
                    >
                        Our Core Values
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 bg-[#F5F3F2] md:grid-cols-3 border border-neutral-300 ml-2">
                    {values.map((value, index) => (
                        <div
                            key={value.title}
                            className={`p-10 lg:p-12 flex flex-col gap-5 ${index < values.length - 1 ? "border-b md:border-b-0 md:border-r border-neutral-300" : ""
                                }`}
                        >
                            <h3
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                className="text-2xl font-light text-[#463F37] leading-snug"
                            >
                                {value.title}
                            </h3>
                            <p className={`${inter.className} text-[12px] text-[#6F6357] leading-[1.9]`}>
                                {value.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}