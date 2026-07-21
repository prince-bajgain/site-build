import { Skeleton } from "@/components/ui/skeleton";

function AwardCardSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center border bg-background border-secondary/40 rounded-4xl mt-3 p-8 lg:p-12">
      <Skeleton className="h-[80px] w-[80px] mb-4 rounded-full bg-accent/10" />
      <Skeleton className="h-5 w-32 mb-2 bg-accent/10" />
      <div className="w-full flex flex-col items-center gap-2">
        <Skeleton className="h-3 w-full bg-accent/10" />
        <Skeleton className="h-3 w-3/4 bg-accent/10" />
      </div>
    </div>
  );
}

export default function AwardsSectionSkeleton() {
  return (
    <section className="w-full bg-white py-12 lg:py-24 text-center">
      <div className="mx-auto container">

        <div className="flex flex-col items-center">
          <Skeleton className="h-3 w-40 mb-4 bg-accent/10" />
          <Skeleton className="h-8 lg:h-10 w-64 mb-6 bg-accent/10" />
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