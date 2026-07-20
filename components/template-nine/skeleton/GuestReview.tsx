import { Skeleton } from "@/components/ui/skeleton";

function ReviewCardSkeleton() {
  return (
    <div className="flex flex-col items-center text-center py-10 bg-white shadow-xl">
      {/* Avatar */}
      <Skeleton className="w-16 h-16 rounded-full mb-5 bg-accent/10" />

      {/* Name */}
      <Skeleton className="h-6 w-32 mb-3 bg-accent/10" />

      {/* Decorative line */}
      <Skeleton className="h-4 w-40 mb-3 bg-accent/10" />

      {/* Quote */}
      <div className="w-full px-8 flex flex-col items-center gap-2">
        <Skeleton className="h-3 w-5/6 bg-accent/10" />
        <Skeleton className="h-3 w-4/6 bg-accent/10" />
      </div>
    </div>
  );
}

export default function GuestSectionSkeleton() {
  return (
    <section className="bg-background py-16 lg:py-20">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14">
          <Skeleton className="h-3 w-28 mb-2 bg-accent/10" />
          <Skeleton className="h-12 md:h-14 w-72 mb-2 bg-accent/10" />
          <Skeleton className="h-6 w-70 mt-2 bg-accent/10" />
        </div>

        {/* Reviews Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <ReviewCardSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}