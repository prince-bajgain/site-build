import { Skeleton } from "@/components/ui/skeleton";

export default function TestimonialSectionSkeleton() {
  return (
    <section className="w-full bg-secondary py-16 overflow-hidden">
      <div className="container">

        <Skeleton className="h-3 w-40 mb-8 bg-secondary/90" />

        {/* Quote skeleton */}
        <div className="flex flex-col gap-3 mb-10 max-w-3xl">
          <Skeleton className="h-9 sm:h-11 lg:h-12 w-full bg-secondary/90" />
          <Skeleton className="h-9 sm:h-11 lg:h-12 w-5/6 bg-secondary/90" />
        </div>

        {/* User skeleton */}
        <div className="flex items-center gap-3 mb-10">
          <Skeleton className="w-16 h-16 shrink-0 rounded-none bg-secondary/90" />
          <Skeleton className="h-3 w-32 bg-secondary/90" />
        </div>

        {/* Navigation skeleton */}
        <div className="flex items-center gap-3">
          <Skeleton className="w-11 h-11 rounded-none bg-secondary/90" />
          <Skeleton className="w-11 h-11 rounded-none bg-secondary/90" />
        </div>

      </div>
    </section>
  );
}