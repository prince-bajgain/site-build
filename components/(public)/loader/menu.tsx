export const MenuSkeleton = () => (
    <div className="max-w-2xl mx-auto">
        {/* Title skeleton */}
        <div className="flex flex-col items-center mb-3 gap-2">
            <div className="h-8 w-40 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-[length:400%_100%] animate-shimmer" />
            <div className="h-[2px] w-14 bg-[#e8dfc8]" />
        </div>

        {/* Accordion rows */}
        <div className="flex flex-col gap-0 mt-4">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center justify-center py-4 gap-4">
                    <div className="h-6 w-36 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-[length:400%_100%] animate-shimmer" />
                    <div className="h-4 w-4 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-[length:400%_100%] animate-shimmer" />
                </div>
            ))}
        </div>
    </div>
);