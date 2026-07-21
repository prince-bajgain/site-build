import { Skeleton } from "@/components/ui/skeleton";

function AwardCardSkeleton() {
    return (
        <div className="rounded-md shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full">
            {/* Image skeleton */}
            <div className="relative flex items-center mt-6 justify-center w-full h-50 overflow-hidden px-4">
                <Skeleton className="w-full h-full bg-secondary/90" />
            </div>

            {/* Content skeleton */}
            <div className="flex flex-col flex-1 p-6 items-center gap-3">
                <Skeleton className="h-7 w-32 bg-secondary/90" />
                <div className="w-full flex flex-col items-center gap-2">
                    <Skeleton className="h-3 w-full bg-secondary/90" />
                    <Skeleton className="h-3 w-full bg-secondary/90" />
                    <Skeleton className="h-3 w-2/3 bg-secondary/90" />
                </div>
            </div>
        </div>
    );
}

export default function AwardsSectionSkeleton() {
    return (
        <section className="w-full bg-background py-20 lg:py-24">
            <div className="max-w-7xl mx-auto">

                {/* Header skeleton */}
                <div className="flex flex-col items-center text-center mb-14 gap-3">
                    <Skeleton className="h-3 w-16 bg-secondary/90" />
                    <Skeleton className="h-10 md:h-12 w-72 bg-secondary/90" />
                    <Skeleton className="w-16 h-0.5 bg-secondary/90" />
                </div>

                {/* Cards skeleton */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {Array.from({ length: 4 }).map((_, index) => (
                        <AwardCardSkeleton key={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}