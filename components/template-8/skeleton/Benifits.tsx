import { Skeleton } from "@/components/ui/skeleton";

function BenefitCardSkeleton({ index }: { index: number }) {
  return (
    <div className="bg-background flex flex-col-2 py-14 gap-6 px-6">
      <h1 className="text-7xl font-bold text-secondary/90">{index + 1}</h1>
      <div className="flex flex-col gap-3 w-full">
        <Skeleton className="h-6 w-32 bg-secondary/90" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-full bg-secondary/90" />
          <Skeleton className="h-3 w-full bg-secondary/90" />
          <Skeleton className="h-3 w-2/3 bg-secondary/90" />
        </div>
      </div>
    </div>
  );
}

export default function BenefitSectionSkeleton() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14">
          <Skeleton className="h-3 w-20 mb-3 bg-secondary/90" />
          <Skeleton className="h-9 sm:h-10 lg:h-12 w-80 bg-secondary/90" />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <BenefitCardSkeleton key={index} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}