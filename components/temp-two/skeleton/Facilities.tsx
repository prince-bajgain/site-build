import { Skeleton } from "@/components/ui/skeleton";

function FacilityCardSkeleton() {
  return (
    <div className="border border-white/10 bg-background/5 flex flex-col items-center justify-center py-6 px-6 text-center">
      <Skeleton className="h-[60px] w-[60px] mb-2 bg-white/10" />
      <Skeleton className="h-4 w-16 bg-white/10" />
    </div>
  );
}

export default function FacilitiesSectionSkeleton() {
  return (
    <section className="w-full bg-foreground py-14 lg:py-16">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-start text-start">
          <Skeleton className="h-3 w-24 mb-2 bg-white/10" />
          <Skeleton className="h-10 md:h-12 w-48 mb-4 bg-white/10" />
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