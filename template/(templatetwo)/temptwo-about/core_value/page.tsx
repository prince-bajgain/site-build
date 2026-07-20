import { useCoreValues } from "@/hooks/public/about";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function CoreValuesHimalaya() {
    const { data: coreValuesData = [], isLoading } = useCoreValues();

    return (
        <section className="bg-background py-14 lg:py-16 w-full">
            <div className="container mx-auto">

                {/* Header */}
                <div className="mb-10">
                    <p className={`${inter.className} text-[12px] font-semibold tracking-[0.22em] uppercase text-accent mb-4`}>
                        What We Believe
                    </p>

                    <h2
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                        className="text-4xl md:text-5xl font-light text-accent leading-tight"
                    >
                        Our Core Values
                    </h2>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 border border-accent/20">

                    {isLoading ? (
                        Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className={`p-10 lg:p-12 flex flex-col gap-5 bg-white animate-pulse ${index < 2
                                    ? "border-b md:border-b-0 md:border-r border-accent/20"
                                    : ""
                                    }`}
                            >
                                <div className="h-7 w-3/5 rounded bg-accent/10" />
                                <div className="flex flex-col gap-3">
                                    <div className="h-3 w-full rounded bg-accent/10" />
                                    <div className="h-3 w-full rounded bg-accent/10" />
                                    <div className="h-3 w-4/5 rounded bg-accent/10" />
                                    <div className="h-3 w-2/3 rounded bg-accent/10" />
                                </div>
                            </div>
                        ))
                    ) : coreValuesData?.length ? (
                        coreValuesData.map((value, index) => (
                            <div
                                key={value.id}
                                className={`p-10 lg:p-12 flex flex-col gap-5 bg-white ${index < coreValuesData.length - 1
                                    ? "border-b md:border-b-0 md:border-r border-accent/20"
                                    : ""
                                    }`}
                            >
                                <h3
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    className="text-2xl font-light text-accent leading-snug"
                                    dangerouslySetInnerHTML={{
                                        __html: value?.name || "",
                                    }}>
                                    {/* {value.name} */}
                                </h3>

                                <p className={`${inter.className} text-[12px] text-accent/80 leading-[1.9]`}
                                    dangerouslySetInnerHTML={{
                                        __html: value?.description || "",
                                    }}>
                                    {/* {value.description} */}
                                </p>
                            </div>
                        ))
                    ) : (
                        <div className="col-span-full flex items-center justify-center min-h-64 py-20">
                            <p
                                className="text-lg font-light text-accent"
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