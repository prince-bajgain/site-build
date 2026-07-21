import Container from "@/components/ui/container";

// Shimmer keyframes
export const ShimmerStyle = () => (
    <style>{`
        @keyframes shimmer {
            0%   { background-position: 100% 0; }
            100% { background-position: -100% 0; }
        }
        .shimmer {
            background: linear-gradient(90deg, #e5e7eb 25%, #f3f4f6 50%, #e5e7eb 75%);
            background-size: 400% 100%;
            animation: shimmer 1.6s ease-in-out infinite;
        }
    `}</style>
);

// Filter tabs skeleton
export const FilterTabsSkeleton = () => (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="shimmer h-9 w-24 rounded-sm" />
        ))}
    </div>
);

// Room card skeleton
export const RoomCardSkeleton = () => (
    <div className="bg-background shadow-sm">
        {/* Image */}
        <div className="shimmer w-full aspect-4/3" />

        {/* Info */}
        <div className="flex justify-between items-center px-4 py-3 gap-4">
            <div className="flex flex-col gap-2 flex-1">
                <div className="shimmer h-6 w-3/4 rounded" />
                <div className="shimmer h-4 w-1/2 rounded" />
            </div>
            <div className="shimmer h-10 w-24 rounded-sm shrink-0" />
        </div>
    </div>
);

// Full rooms grid skeleton
export const RoomsSkeleton = () => (
    <div>
        <ShimmerStyle />

        {/* Banner placeholder — static, no shimmer/loading animation */}
        <div className="w-full h-60 md:h-80 bg-gray-200" />

        <section className="bg-background py-14">
            <Container>
                <FilterTabsSkeleton />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <RoomCardSkeleton key={i} />
                    ))}
                </div>
            </Container>
        </section>
    </div>
);