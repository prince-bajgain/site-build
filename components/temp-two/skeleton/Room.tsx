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

// Single room card skeleton
export const RoomCardSkeleton = () => (
    <div className="bg-background rounded-2xl overflow-hidden flex flex-col shadow-lg">
        {/* Image */}
        <div className="shimmer w-full aspect-4/3" />

        {/* Content */}
        <div className="p-4 flex flex-col gap-3 flex-1">
            {/* Title */}
            <div className="shimmer h-6 w-3/4 rounded-md" />

            {/* Facility pills */}
            <div className="flex flex-wrap gap-x-3 gap-y-2">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="shimmer h-4 w-16 rounded-full" />
                ))}
            </div>

            {/* Price + Button */}
            <div className="flex items-center justify-between mt-auto pt-3">
                <div className="shimmer h-7 w-28 rounded-md" />
                <div className="shimmer h-10 w-28 rounded-full" />
            </div>
        </div>
    </div>
);

// Full page skeleton
export const RoomsSkeleton = () => (
    <main className="bg-background">
        <ShimmerStyle />

        {/* Hero skeleton */}
        <section className="shimmer relative h-95 md:h-107.5 lg:h-122.5" />

        {/* Content skeleton */}
        <section className="bg-background mx-auto px-4 lg:px-16">
            <div className="max-w-7xl mx-auto py-10">
                {/* Filter tabs */}
                <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="shimmer h-10 w-24 rounded-full" />
                    ))}
                </div>
            </div>

            {/* Room grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pb-16">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <RoomCardSkeleton key={i} />
                ))}
            </div>
        </section>
    </main>
);