import { ValuesSkeleton } from "@/components/(public)/loader/about";
import Container from "@/components/ui/container";
import { useCoreValues } from "@/hooks/public/about";

const CoreValues = () => {
    const { data: coreValues = [], isLoading } = useCoreValues();

    return (
        <div>
            {/* Core Values Section */}
            <section className="bg-background py-16 md:py-24">
                <Container>
                    {/* Section Heading */}
                    <div className="text-center mb-10">
                        <p className="text-sm font-bold text-primary uppercase mb-2">
                            What We Believe
                        </p>

                        <h3
                            className="relative text-2xl md:text-3xl font-bold text-primary-12 mb-3 after:content-[''] after:block after:w-14 after:h-0.5 after:bg-primary after:mt-2 after:mx-auto"
                            style={{ fontFamily: "var(--font-cormorant)" }}
                        >
                            Our Core Values
                        </h3>
                    </div>

                    {/* Values Cards */}
                    {isLoading ? (
                        <ValuesSkeleton />
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {coreValues?.length > 0 ? (
                            coreValues?.slice(0, 3)?.map((value, index) => (
                                <div
                                    key={index}
                                    className="border border-primary bg-background rounded-sm px-8 py-10 text-center"
                                >
                                    <h4
                                        className="text-[22px] font-bold text-primary mb-4"
                                        style={{ fontFamily: "var(--font-cormorant)" }}
                                        dangerouslySetInnerHTML={{
                                            __html: value.name || "",
                                        }}>
                                        {/* {value.name} */}
                                    </h4>

                                    <p
                                        className="text-primary text-sm leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: value.description || "" }}
                                    />
                                </div>
                            ))
                            ) : (
                                <div className="col-span-full">
                                    <div className="col-span-full text-lg text-center text-primary/80 font-light tracking-wide py-10">
                                        No Core Values Available
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </Container>
            </section>
        </div>
    );
};

export default CoreValues;