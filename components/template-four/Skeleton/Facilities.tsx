import { Skeleton } from "@/components/ui/skeleton";

function FacilityCardSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center py-6 px-6 text-center border border-secondary/20">
      <Skeleton className="h-16.25 w-16.25 mb-2 bg-accent/10" />
      <Skeleton className="h-4 w-20 mt-2 bg-accent/10" />
    </div>
  );
}

export default function FacilitiesSectionSkeleton() {
  return (
    <section className="w-full bg-neutral-1 py-20 lg:py-24">
      <div className="container mx-auto">

        {/* Heading skeleton */}
        <div className="flex flex-col items-center text-center mb-10">
          <Skeleton className="h-4 w-28 mb-4 bg-accent/10" />
          <Skeleton className="h-9 lg:h-12 w-48 mb-3 bg-accent/10" />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <FacilityCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}