import { Skeleton } from "@/components/ui/skeleton";

function BenefitCardSkeleton() {
  return (
    <div className="border border-accent/20 bg-white p-7">
      <Skeleton className="h-7 w-40 mb-5 bg-accent/10" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full bg-accent/10" />
        <Skeleton className="h-3 w-full bg-accent/10" />
        <Skeleton className="h-3 w-2/3 bg-accent/10" />
      </div>
    </div>
  );
}

export default function BenefitsSectionSkeleton() {
  return (
    <section className="py-14 lg:py-16">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-start text-start mb-14">
          <Skeleton className="h-3 w-20 mb-3 bg-accent/10" />
          <Skeleton className="h-10 md:h-12 w-72 mb-4 bg-accent/10" />
        </div>

        {/* Cards Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <BenefitCardSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}