import { Skeleton } from "@/components/ui/skeleton";

function BenefitCardSkeleton() {
  return (
    <div className="flex flex-col items-start text-left border-l-2 border-secondary pl-5 sm:pl-7 py-2">
      <Skeleton className="h-6 md:h-7 w-40 mb-2 md:mb-3 bg-accent/10" />
      <div className="flex flex-col gap-2 max-w-[90%] sm:max-w-120 w-full">
        <Skeleton className="h-3 w-full bg-accent/10" />
        <Skeleton className="h-3 w-full bg-accent/10" />
        <Skeleton className="h-3 w-2/3 bg-accent/10" />
      </div>
    </div>
  );
}

export default function BenefitsSectionSkeleton() {
  return (
    <section className="w-full bg-background py-12 lg:py-24">
      <div className="container mx-auto">
        <div className="flex flex-col items-start sm:items-center">
          <Skeleton className="h-3 w-24 mb-3 bg-accent/10" />
          <Skeleton className="h-9 lg:h-10 w-64 mb-6 bg-accent/10" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 md:gap-x-20 gap-y-10 md:gap-y-12">
          {Array.from({ length: 6 }).map((_, index) => (
            <BenefitCardSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}