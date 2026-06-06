import { useCoreValues } from "@/hooks/public/about";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] })

export default function CoreValuesHimalaya() {

    const { data: coreValuesData } = useCoreValues();
    return (
        <section className="bg-[#E7E3DF] py-16 lg:py-20 min-h-125">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-10">
                    <p className={` ${inter.className}  text-[12px] font-semibold tracking-[0.22em] uppercase text-[#594F46] mb-4`}>
                        What We Believe
                    </p>
                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-[#463F37] leading-tight"
                    >
                        Our Core Values
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 bg-[#F5F3F2] md:grid-cols-3 border border-neutral-300">
                    {coreValuesData && coreValuesData.length > 0 ? (
                        coreValuesData.map((value, index) => (
                            <div
                                key={value.id}
                                className={`p-10 lg:p-12 flex flex-col gap-5 ${index < coreValuesData.length - 1
                                        ? "border-b md:border-b-0 md:border-r border-neutral-300"
                                        : ""
                                    }`}
                            >
                                <h3
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-2xl font-light text-[#463F37] leading-snug"
                                >
                                    {value.name}
                                </h3>

                                <p className={`${inter.className} text-[12px] text-[#6F6357] leading-[1.9]`}>
                                    {value.description}
                                </p>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex items-center min-h-56 justify-center py-20">
                            <p className="text-lg text-[#6F6357] font-light sm:text-lg"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                                No core values available
                            </p>
                        </div>
                    )}
                </div>

            </div>
        </section>
    );
}