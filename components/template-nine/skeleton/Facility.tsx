import { Skeleton } from "@/components/ui/skeleton";

export default function FacilitiesIconSectionSkeleton() {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center mb-14">
          <Skeleton className="h-3 w-24 mb-2 bg-accent/10" />
          <Skeleton className="h-12 md:h-14 w-48 mb-2 bg-accent/10" />
          <Skeleton className="h-6 w-70 mt-2 bg-accent/10" />
        </div>

        {/* Facilities Cards skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-5 py-12 px-6 text-center shadow-xl bg-white"
            >
              <Skeleton className="h-[50px] w-[50px] rounded-full bg-accent/10" />
              <Skeleton className="h-4 w-20 bg-accent/10" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}