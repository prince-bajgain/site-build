import { Skeleton } from "@/components/ui/skeleton";

function BenefitCardSkeleton({ index }: { index: number }) {
  return (
    <div className="relative bg-white px-8 py-16 flex flex-col shadow-xl">
      {/* Large faded number placeholder */}
      <span
        className="absolute text-[54px] font-light text-accent/10 leading-none select-none"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative z-10 mt-16">
        <Skeleton className="h-6 w-40 mb-4 bg-accent/10" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-3 w-full bg-accent/10" />
          <Skeleton className="h-3 w-full bg-accent/10" />
          <Skeleton className="h-3 w-2/3 bg-accent/10" />
        </div>
      </div>
    </div>
  );
}

export default function BenifitsSectionSkeleton() {
  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14">
          <Skeleton className="h-3 w-20 mb-2 bg-accent/10" />
          <Skeleton className="h-12 md:h-14 w-96 mb-2 bg-accent/10" />
          <Skeleton className="h-6 w-70 mt-2 bg-accent/10" />
        </div>

        {/* Cards Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, index) => (
            <BenefitCardSkeleton key={index} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}