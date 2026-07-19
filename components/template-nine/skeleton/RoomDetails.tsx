import React from 'react'
import { Skeleton } from "@/components/ui/skeleton";

const RoomDetailSkeleton = () => {
    return (
        <div className="min-h-screen bg-background mx-auto container py-10 lg:pt-24">
            <div className="flex flex-col lg:flex-row">

                {/* IMAGE skeleton */}
                <div className="relative w-full lg:w-1/2 h-100 sm:h-125 lg:h-screen lg:sticky lg:top-0 overflow-hidden">
                    <Skeleton className="absolute inset-0 w-full h-full rounded-none bg-accent/10" />
                </div>

                {/* DETAILS skeleton */}
                <div className="w-full lg:w-1/2 px-8 md:px-14 lg:px-16 py-10 lg:py-16 flex flex-col justify-center">

                    <Skeleton className="h-10 md:h-12 w-3/4 mb-3 bg-accent/10" />
                    <Skeleton className="h-4 w-40 mb-8 bg-accent/10" />

                    <Skeleton className="h-6 w-32 mb-6 bg-accent/10" />

                    <div className="flex flex-wrap gap-5 mb-8">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <Skeleton key={i} className="h-4 w-20 bg-accent/10" />
                        ))}
                    </div>

                    <hr className="border-accent/30 mb-8" />

                    <Skeleton className="h-3 w-24 mb-2 bg-accent/10" />
                    <Skeleton className="h-9 w-48 mb-8 bg-accent/10" />

                    <Skeleton className="w-full h-14 mb-4 rounded-none bg-accent/10" />
                    <Skeleton className="w-full h-14 rounded-none bg-accent/10" />

                </div>
            </div>
        </div>
    );
}

export default RoomDetailSkeleton;