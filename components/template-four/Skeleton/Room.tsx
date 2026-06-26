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

// Single card skeleton — mirrors RoomCard exactly
export const RoomCardSkeleton = () => (
    <div className="flex flex-col bg-foreground/30 p-3 overflow-hidden">
        {/* Image block */}
        <div className="shimmer h-70 w-full" />

        {/* Content */}
        <div className="px-5 pt-5 pb-3 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
                <div className="shimmer h-8 w-2/3 rounded" />
                <div className="shimmer h-5 w-20 rounded mt-1 shrink-0" />
            </div>
            <div className="shimmer h-4 w-1/2 rounded" />
        </div>

        {/* Book Now button */}
        <div className="shimmer h-12 w-full mt-1" />
    </div>
);

// Full page skeleton
export const RoomsSkeleton = () => (
    <div className="bg-himalyan-2">
        <ShimmerStyle />

        {/* Hero skeleton */}
        <section className="shimmer relative w-full h-80 md:h-125" />

        {/* Content skeleton */}
        <main className="bg-background min-h-screen px-6 lg:px-8 py-12">
            <div className="max-w-7xl mx-auto">
                {/* Filter tab skeletons */}
                <div className="flex items-center gap-3 flex-wrap mb-10">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="shimmer h-10 w-24 rounded-sm" />
                    ))}
                </div>

                {/* Room grid skeletons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <RoomCardSkeleton key={i} />
                    ))}
                </div>
            </div>
        </main>
    </div>
);