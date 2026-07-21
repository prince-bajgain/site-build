import { Skeleton } from "@/components/ui/skeleton";

function BenefitCardSkeleton({ index }: { index: number }) {
  return (
    <div className="flex flex-col gap-4 py-3 sm:py-6 lg:pr-24">
      <div className="flex items-center gap-3">
        <span
          className="italic text-xl text-white/40"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>
        <Skeleton className="h-6 sm:h-7 w-40 bg-white/10" />
      </div>

      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full bg-white/10" />
        <Skeleton className="h-3 w-3/4 bg-white/10" />
      </div>

      <div className="mt-2 h-px bg-accent/30" />
    </div>
  );
}

export default function BenefitsSectionSkeleton() {
  return (
    <section className="w-full min-h-125 bg-foreground py-8 sm:py-10 lg:py-16">
      <div className="mx-auto container">

        {/* Header skeleton */}
        <div className="mb-16 flex flex-col items-center text-center sm:mb-20">
          <Skeleton className="h-3 w-24 mb-5 bg-white/10" />
          <Skeleton className="h-8 sm:h-9 lg:h-11 xl:h-14 w-64 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2">
          {Array.from({ length: 6 }).map((_, index) => (
            <BenefitCardSkeleton key={index} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}