"use client";
import { useCoreValues } from "@/hooks/public/about";

function ValueCardSkeleton() {
    return (
        <div className="bg-background flex flex-col-2 py-14 gap-6 px-6 animate-pulse">
            <div className="h-16 w-10 rounded bg-accent/10 shrink-0" />
            <div className="flex flex-col w-full gap-3">
                <div className="h-6 w-2/3 rounded bg-accent/10" />
                <div className="flex flex-col gap-2">
                    <div className="h-4 w-full rounded bg-accent/10" />
                    <div className="h-4 w-full rounded bg-accent/10" />
                    <div className="h-4 w-4/5 rounded bg-accent/10" />
                </div>
            </div>
        </div>
    );
}

export default function OurValueSection() {
    const { data: coreValuesData = [], isLoading } = useCoreValues();


    return (
        <section className="w-full py-16">
            <div className="container mx-auto">
                <div className="flex flex-col text-center mb-14">
                    <span
                        className="text-xs sm:text-sm font-bold tracking-widest text-secondary uppercase mb-3"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        What we believe
                    </span>
                    <h2
                        className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight uppercase leading-tight text-accent"
                        style={{ fontFamily: "var(--font-inter), sans-serif" }}
                    >
                        OUR CORE VALUES
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {isLoading ? (
                        Array.from({ length: 6 }).map((_, i) => (
                            <ValueCardSkeleton key={i} />
                        ))
                    ) : coreValuesData && coreValuesData.length > 0 ? (
                        coreValuesData.slice(0, 8).map((value: any, i) => (
                            <div
                                key={value.id || value.name || i}
                                className="bg-background flex flex-col-2 py-14 gap-6 px-6 transition-colors"
                            >
                                <h1 className="text-7xl font-bold text-accent/20">{i + 1}</h1>
                                <div className="flex flex-col">
                                    <p className="text-xl font-semibold text-accent mb-3">
                                        {value.name}
                                    </p>
                                    <div
                                        className="text-base text-accent/60 font-semibold text-justify"
                                        dangerouslySetInnerHTML={{
                                            __html: value.description || "",
                                        }}
                                    />
                                </div>

                            </div>
                        ))
                    ) : (
                        <div className="col-span-full text-lg text-gray-700 text-center font-light tracking-wide py-10">
                            No Core Values Available
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}