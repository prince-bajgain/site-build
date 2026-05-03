export const ContactSkeleton = () => (
    <div className="flex flex-col md:flex-row gap-8">

        {/* Left skeleton */}
        <div className="flex flex-col gap-6 md:w-1/2">
            {/* Title + subtitle */}
            <div className="flex flex-col gap-3">
                <div className="h-8 w-48 rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%] animate-shimmer" />
                <div className="h-4 w-full rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
                <div className="h-4 w-4/5 rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
            </div>

            {/* Contact info rows */}
            <ul className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                    <li key={i} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-sm bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer flex-shrink-0" />
                        <div className="h-4 w-56 mt-2 rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
                    </li>
                ))}
            </ul>

            {/* Map placeholder */}
            <div className="w-full h-52 rounded-sm bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
        </div>

        {/* Right skeleton */}
        <div className="md:w-1/2 bg-[#112E49] p-4 flex flex-col gap-6">
            {/* Title */}
            <div className="h-8 w-48 rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />

            <div className="flex flex-col gap-5">
                {/* Two input fields */}
                <div className="flex flex-col md:flex-row gap-4">
                    {[1, 2].map((i) => (
                        <div key={i} className="flex-1 flex flex-col gap-2">
                            <div className="h-3 w-20 rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
                            <div className="h-8 w-full rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
                        </div>
                    ))}
                </div>

                {/* Textarea */}
                <div className="flex flex-col gap-2">
                    <div className="h-3 w-24 rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
                    <div className="h-32 w-full rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
                </div>

                {/* Button */}
                <div className="h-11 w-full rounded bg-linear-to-r from-[#1a3354] via-[#243f63] to-[#1a3354] bg-size-[400%_100%]animate-shimmer" />
            </div>
        </div>

    </div>
);