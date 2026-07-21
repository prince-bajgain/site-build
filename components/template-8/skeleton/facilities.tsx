import { Skeleton } from "@/components/ui/skeleton";

function FacilityCardSkeleton() {
  return (
    <div className="bg-background flex flex-col items-center justify-center py-14 px-6 text-center gap-4">
      <Skeleton className="h-[60px] w-[60px] bg-secondary/90" />
      <Skeleton className="h-4 w-20 bg-secondary/90" />
    </div>
  );
}

export default function FacilitiesSectionSkeleton() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col text-center mb-14">
          <div className="flex flex-col items-center">
            <Skeleton className="h-3 w-24 mb-3 bg-secondary/90" />
            <Skeleton className="h-9 sm:h-10 lg:h-12 w-56 bg-secondary/90" />
          </div>
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <FacilityCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}