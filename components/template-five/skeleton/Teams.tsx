import { Skeleton } from "@/components/ui/skeleton";

export default function TeamCarouselSectionSkeleton() {
  return (
    <section className="w-full bg-white min-h-125 py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Header skeleton */}
        <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
          <Skeleton className="h-3 w-32 mb-3 bg-accent/10" />
          <Skeleton className="h-9 sm:h-10 lg:h-12 w-64 bg-accent/10" />
        </div>

        {/* Carousel skeleton */}
        <div className="flex gap-4 sm:gap-6 pb-10 overflow-hidden">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className={`shrink-0 basis-full sm:basis-1/2 lg:basis-1/3 ${
                i % 2 !== 0 ? "lg:-mt-12" : "lg:mt-12"
              }`}
            >
              <Skeleton className="aspect-4/5 w-full rounded-none bg-accent/10" />
            </div>
          ))}
        </div>

        {/* Navigation skeleton */}
        <div className="mt-10 flex justify-center gap-3">
          <Skeleton className="h-11 w-11 rounded-none bg-accent/10" />
          <Skeleton className="h-11 w-11 rounded-none bg-accent/10" />
        </div>

      </div>
    </section>
  );
}