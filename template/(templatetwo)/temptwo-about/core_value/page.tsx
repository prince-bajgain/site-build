import { useCoreValues } from "@/hooks/public/about";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function CoreValuesHimalaya() {
    const { data: coreValuesData } = useCoreValues();

    return (
        <section className="bg-background text-foreground py-16 lg:py-20 ">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-10">
                    <p className={`${inter.className} text-[12px] font-semibold tracking-[0.22em] uppercase text-foreground mb-4`}>
                        What We Believe
                    </p>

                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-foreground leading-tight"
                    >
                        Our Core Values
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 bg-foreground md:grid-cols-3 border border-foreground">

                    {coreValuesData?.length ? (
                        coreValuesData.map((value, index) => (
                            <div
                                key={value.id}
                                className={`p-10 lg:p-12 flex flex-col gap-5 ${
                                    index < coreValuesData.length - 1
                                        ? "border-b md:border-b-0 md:border-r border-background"
                                        : ""
                                }`}
                            >
                                <h3
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-2xl font-light text-background leading-snug"
                                >
                                    {value.name}
                                </h3>

                                <p className={`${inter.className} text-[12px] text-background leading-[1.9]`}>
                                    {value.description}
                                </p>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-1 md:col-span-3 p-12 text-center">
                            <p
                                className="text-background text-sm opacity-70"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                No core values available
                            </p>
                        </div>
                    )}

                </div>

            </div>
        </section>
    );
}