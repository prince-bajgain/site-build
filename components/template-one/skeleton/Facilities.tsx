import { Skeleton } from "@/components/ui/skeleton";

function FacilityCardSkeleton() {
  return (
    <div className="border border-background/10 bg-primary flex flex-col items-center justify-center py-6 text-center gap-2">
      <Skeleton className="h-[80px] w-[80px] mb-2 bg-secondary/90" />
      <Skeleton className="h-4 w-20 bg-secondary/90" />
      <Skeleton className="h-4 w-28 bg-secondary/90" />
    </div>
  );
}

export default function FacilitiesSectionSkeleton() {
  return (
    <section className="w-full bg-primary py-20 lg:py-20">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14">
          <Skeleton className="h-4 w-28 mb-5 bg-secondary/90" />
          <Skeleton className="h-10 md:h-12 w-48 mb-4 bg-secondary/90" />
          <Skeleton className="w-16 h-0.5 bg-secondary/90" />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <FacilityCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}