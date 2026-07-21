import { Skeleton } from "@/components/ui/skeleton";

function ReviewCardSkeleton() {
  return (
    <div className="border border-gray-200 p-8 flex flex-col justify-between gap-10">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-full bg-secondary/90" />
        <Skeleton className="h-3 w-full bg-secondary/90" />
        <Skeleton className="h-3 w-2/3 bg-secondary/90" />
      </div>

      <div className="flex items-center gap-3">
        <Skeleton className="w-14 h-14 shrink-0 rounded-none bg-secondary/90" />
        <Skeleton className="h-3 w-24 bg-secondary/90" />
      </div>
    </div>
  );
}

export default function GuestReviewsSectionSkeleton() {
  return (
    <section className="bg-foreground py-20 md:py-24">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14 gap-3">
          <Skeleton className="h-3 w-24 bg-secondary/90" />
          <Skeleton className="h-10 md:h-12 w-72 bg-secondary/90" />
          <Skeleton className="w-16 h-0.5 bg-secondary/90" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, index) => (
            <ReviewCardSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}