import Container from "@/components/ui/container";

const AboutLoader = () => {
    return (
        <section>
            <ShimmerStyle />
            <HeroSkeleton />
            <StorySkeleton />
            <StatsSkeleton />
            <ValuesSkeleton />
            <TeamSkeleton />
        </section>
    );
};

export default AboutLoader;

// Inject shimmer keyframes once
const ShimmerStyle = () => (
    <style>{`
        @keyframes shimmer {
            0%   { background-position: 100% 0; }
            100% { background-position: -100% 0; }
        }
        .shimmer-light {
            background: linear-gradient(90deg, #e8e0d0 25%, #f0e8d8 50%, #e8e0d0 75%);
            background-size: 400% 100%;
            animation: shimmer 1.6s ease-in-out infinite;
        }
        .shimmer-dark {
            background: linear-gradient(90deg, #0f2236 25%, #172e48 50%, #0f2236 75%);
            background-size: 400% 100%;
            animation: shimmer 1.6s ease-in-out infinite;
        }
        .shimmer-white {
            background: linear-gradient(90deg, #ebebeb 25%, #f5f5f5 50%, #ebebeb 75%);
            background-size: 400% 100%;
            animation: shimmer 1.6s ease-in-out infinite;
        }
    `}</style>
);

// Hero skeleton
export const HeroSkeleton = () => (
    <section className="relative overflow-hidden bg-[#1a2b3c]">
        <div className="relative z-10 flex min-h-60 items-center justify-center px-4 py-20 text-center md:min-h-80 md:py-28">
            <div className="flex flex-col items-center gap-3">
                <div className="shimmer-dark h-10 w-64 rounded md:h-12 md:w-96" />
                <div className="shimmer-dark h-0.5 w-16 mt-1" />
            </div>
        </div>
    </section>
);

// Story skeleton
export const StorySkeleton = () => (
    <section className="mb-6 bg-white">
        <Container>
            <div className="flex flex-col items-center justify-center gap-12 py-12 md:flex-row md:gap-20 md:py-16">
                <div className="flex-1 flex flex-col gap-3">
                    <div className="shimmer-light h-8 w-48 rounded" />
                    <div className="shimmer-light h-0.5 w-14" />
                    <div className="flex flex-col gap-2 mt-2">
                        <div className="shimmer-light h-4 w-full rounded" />
                        <div className="shimmer-light h-4 w-full rounded" />
                        <div className="shimmer-light h-4 w-5/6 rounded" />
                        <div className="shimmer-light h-4 w-4/6 rounded" />
                        <div className="shimmer-light h-4 w-full rounded mt-2" />
                        <div className="shimmer-light h-4 w-3/4 rounded" />
                    </div>
                </div>
                <div className="shimmer-light shrink-0 h-44 w-44 md:h-56 md:w-96 lg:h-64 lg:w-96" />
            </div>
        </Container>
    </section>
);

// Stats skeleton
export const StatsSkeleton = () => (
    <section className="py-16 md:py-24 bg-[#08131f]">
        <Container>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-3">
                        <div className="shimmer-dark h-12 w-24 rounded md:h-14" />
                        <div className="shimmer-dark h-4 w-28 rounded" />
                    </div>
                ))}
            </div>
        </Container>
    </section>
);

// Core Values skeleton
export const ValuesSkeleton = () => (
    <section className="py-16 md:py-24 bg-[#fdf8ee]">
        <Container>
            <div className="mb-10 flex flex-col items-center gap-3">
                <div className="shimmer-light h-3 w-28 rounded" />
                <div className="shimmer-light h-8 w-44 rounded" />
                <div className="shimmer-light h-0.5 w-14" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                        key={i}
                        className="rounded-sm border border-[rgba(201,150,12,0.30)] bg-white px-8 py-10 flex flex-col items-center gap-4"
                    >
                        <div className="shimmer-light h-6 w-32 rounded" />
                        <div className="flex flex-col gap-2 w-full">
                            <div className="shimmer-light h-3 w-full rounded" />
                            <div className="shimmer-light h-3 w-full rounded" />
                            <div className="shimmer-light h-3 w-4/5 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </Container>
    </section>
);

// Team skeleton
export const TeamSkeleton = () => (
    <section className="py-16 md:py-24 bg-white">
        <Container>
            <div className="mb-10 flex flex-col items-center gap-3">
                <div className="shimmer-white h-3 w-20 rounded" />
                <div className="shimmer-white h-8 w-44 rounded" />
                <div className="shimmer-white h-0.5 w-14" />
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {[1, 2, 3].map((i) => (
                    <div
                        key={i}
                        className="overflow-hidden rounded-sm border border-[rgba(201,150,12,0.30)] bg-white"
                    >
                        <div className="shimmer-white h-64 w-full" />
                        <div className="p-6 flex flex-col items-center gap-3">
                            <div className="shimmer-white h-6 w-36 rounded" />
                            <div className="shimmer-white h-3 w-24 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </Container>
    </section>
);