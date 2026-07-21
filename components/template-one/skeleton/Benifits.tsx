import { Skeleton } from "@/components/ui/skeleton";

function BenefitCardSkeleton() {
  return (
    <div className="border border-secondary/20 bg-background p-8">
      <Skeleton className="h-7 md:h-8 w-40 mb-3 bg-secondary/90" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full bg-secondary/90" />
        <Skeleton className="h-3 w-full bg-secondary/90" />
        <Skeleton className="h-3 w-2/3 bg-secondary/90" />
      </div>
    </div>
  );
}

export default function BenefitsSectionSkeleton() {
  return (
    <section className="bg-background py-16 md:py-20">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14 gap-3">
          <Skeleton className="h-3 w-20 bg-secondary/90" />
          <Skeleton className="h-10 md:h-12 w-72 bg-secondary/90" />
          <Skeleton className="w-16 h-0.5 bg-secondary/90" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <BenefitCardSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}