import { Skeleton } from "@/components/ui/skeleton";

function AwardCardSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center border border-white/10 bg-background/5 rounded-sm mb-8 p-8 lg:p-12">
      <Skeleton className="h-15 w-15 mb-4 bg-white/10" />
      <Skeleton className="h-5 w-32 mb-3 bg-white/10" />
      <div className="w-full flex flex-col items-center gap-2">
        <Skeleton className="h-3 w-full bg-white/10" />
        <Skeleton className="h-3 w-3/4 bg-white/10" />
      </div>
    </div>
  );
}

export default function AwardsSectionSkeleton() {
  return (
    <section className="w-full bg-foreground py-14 lg:py-16">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-start text-start mb-14">
          <Skeleton className="h-3 w-20 mb-3 bg-white/10" />
          <Skeleton className="h-10 md:h-12 w-72 mb-4 bg-white/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <AwardCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}