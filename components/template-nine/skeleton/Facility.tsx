import React from 'react'

const FacilityCardSkeleton = () => {
   return (
        <div className="flex flex-col border border-background overflow-hidden">
            {/* Image skeleton */}
            <div
                className="relative w-full overflow-hidden bg-gray-200 animate-pulse"
                style={{ height: "300px" }}
            />

            {/* Content skeleton */}
            <div className="p-6 bg-background flex flex-col gap-3">
                <div className="h-5 w-1/2 bg-gray-200 rounded animate-pulse" />
                <div className="space-y-2">
                    <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-full bg-gray-200 rounded animate-pulse" />
                    <div className="h-3 w-2/3 bg-gray-200 rounded animate-pulse" />
                </div>
            </div>
        </div>
    );
}

export default FacilityCardSkeleton
