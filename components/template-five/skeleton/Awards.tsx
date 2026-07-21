import { Skeleton } from "@/components/ui/skeleton";

function AwardCardSkeleton({ index }: { index: number }) {
  const isLastCol = (index + 1) % 4 === 0;
  const isLastColMobile = (index + 1) % 2 === 0;

  return (
    <div
      className={`
        flex flex-col items-center justify-center gap-5 py-12 px-6
        border-gray-200
        ${!isLastColMobile ? "border-r-2" : ""}
        ${!isLastCol ? "lg:border-r-2" : "lg:border-r-0"}
        ${isLastColMobile ? "border-r-0" : ""}
      `}
    >
      <Skeleton className="h-7 w-[200px] bg-accent/10" />
      <Skeleton className="h-4 w-28 bg-accent/10" />
    </div>
  );
}

export default function AwardsSectionSkeleton() {
  return (
    <section className="w-full bg-background py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <Skeleton className="h-3 w-16 mb-3 bg-accent/10" />
          <Skeleton className="h-10 sm:h-12 lg:h-16 w-72 bg-accent/10" />
        </div>

        {/* Grid skeleton */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8">
          {Array.from({ length: 8 }).map((_, index) => (
            <AwardCardSkeleton key={index} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}