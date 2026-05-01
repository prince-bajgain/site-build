
export const FacilitySkeleton = () => (
    <div className="flex flex-col gap-12">
        {[0, 1, 2].map((index) => (
            <div
                key={index}
                className={`flex justify-between items-center gap-8 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""
                    }`}
            >
                {/* Image skeleton */}
                <div className="w-full md:w-1/3 relative h-64 md:h-72 lg:h-80 overflow-hidden shrink-0 rounded-sm">
                    <div className="w-full h-full bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                </div>

                {/* Text skeleton */}
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    {/* Title */}
                    <div className="h-8 w-2/3 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                    {/* Underline accent */}
                    <div className="h-[2px] w-14 bg-[#e8dfc8]" />
                    {/* Description lines */}
                    <div className="flex flex-col gap-2 mt-1">
                        <div className="h-4 w-full rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-full rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-5/6 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                        <div className="h-4 w-4/6 rounded bg-linear-to-r from-[#e8dfc8] via-[#f5edd8] to-[#e8dfc8] bg-size-[400%_100%] animate-shimmer" />
                    </div>
                </div>
            </div>
        ))}
    </div>
);
