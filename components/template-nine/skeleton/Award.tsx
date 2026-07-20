import { Skeleton } from "@/components/ui/skeleton";

function AwardCardSkeleton() {
  return (
    <div className="flex flex-col items-center text-center py-6 bg-white px-4 shadow-lg">
      <Skeleton className="w-17.5 h-17.5 mb-4 bg-accent/10" />

      {/* Title */}
      <Skeleton className="h-6 w-32 mb-2 bg-accent/10" />

      {/* Description */}
      <div className="w-full flex flex-col items-center gap-2">
        <Skeleton className="h-3 w-full bg-accent/10" />
        <Skeleton className="h-3 w-full bg-accent/10" />
        <Skeleton className="h-3 w-3/4 bg-accent/10" />
      </div>
    </div>
  );
}

export default function AwardsSectionSkeleton() {
  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14">
          <Skeleton className="h-3 w-20 mb-2 bg-accent/10" />
          <Skeleton className="h-12 md:h-14 w-80 mb-2 bg-accent/10" />
          <Skeleton className="h-6 w-70 mt-2 bg-accent/10" />
        </div>

        {/* Awards Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <AwardCardSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}