import React from 'react'

// Shimmer keyframes
const ShimmerStyle = () => (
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

const RoomDetailSkeleton = () => (
    <main className="bg-[#F5F3F2] min-h-screen px-6 lg:px-8 py-10">
        <ShimmerStyle />
        <div className="max-w-7xl mx-auto">

            {/* Image slider skeleton */}
            <div className="shimmer w-full mb-6" style={{ height: "500px" }} />

            {/* Content row */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">

                {/* Left — Room info + Facilities */}
                <div className="flex flex-col gap-5">

                    {/* Room name + meta */}
                    <div className="flex flex-col gap-2">
                        <div className="shimmer h-9 w-64 rounded" />
                        <div className="shimmer h-4 w-40 rounded" />
                    </div>

                    {/* Facilities card */}
                    <div className="border border-secondary/20 bg-background p-6 h-full flex flex-col gap-5">
                        <div className="shimmer h-10 w-36 rounded" />
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                                <div key={i} className="flex items-center gap-2.5">
                                    <div className="shimmer w-2 h-2 rounded-full shrink-0" />
                                    <div className="shimmer h-4 w-24 rounded" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right — Price + Booking */}
                <div className="flex flex-col border border-secondary/20 bg-background p-7 h-fit gap-5">
                    {/* Label */}
                    <div className="flex flex-col gap-2">
                        <div className="shimmer h-3 w-24 rounded" />
                        <div className="shimmer h-10 w-48 rounded" />
                    </div>
                    {/* Book Now button */}
                    <div className="shimmer h-12 w-full rounded" />
                    {/* Contact Us button */}
                    <div className="shimmer h-12 w-full rounded" />
                </div>

            </div>
        </div>
    </main>
);

export default RoomDetailSkeleton;