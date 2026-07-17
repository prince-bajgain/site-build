import React from 'react'

const RoomSkeleton = () => {

    return (
        <div className="flex flex-col border border-gray-100 shadow-xl overflow-hidden">
            {/* Image skeleton */}
            <div
                className="relative overflow-hidden bg-gray-200 animate-pulse"
                style={{ height: "450px" }}
            />

            {/* Content skeleton */}
            <div className="pt-5 pb-6 px-4 space-y-4">
                <div className="h-7 w-3/4 bg-gray-200 rounded animate-pulse" />

                <div className="flex items-center gap-2">
                    <div className="h-3 w-14 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-14 bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-14 bg-gray-200 rounded animate-pulse" />
                </div>

                <div className="h-4 w-1/3 bg-gray-200 rounded animate-pulse mt-6" />
            </div>
        </div>
    );
}

export default RoomSkeleton
