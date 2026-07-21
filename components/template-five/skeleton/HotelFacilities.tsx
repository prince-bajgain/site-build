import { Skeleton } from "@/components/ui/skeleton";

export default function HotelFacilitiesSectionSkeleton() {
  return (
    <section className="w-full px-6 py-12 lg:py-16">
      <div className="mx-auto container">
        <div className="flex flex-col divide-y divide-accent/30">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 gap-8 py-12 first:pt-0 last:pb-0 sm:grid-cols-2 sm:gap-12 items-center ${
                index % 2 === 0 ? "sm:pl-20" : ""
              }`}
            >
              {/* Image */}
              <Skeleton className="aspect-4/3 w-full rounded-none bg-accent/10" />

              {/* Text */}
              <div className="flex flex-col justify-center gap-3">
                <Skeleton className="h-8 w-12 bg-accent/10" />
                <Skeleton className="h-8 w-3/4 bg-accent/10" />
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-full bg-accent/10" />
                  <Skeleton className="h-4 w-full bg-accent/10" />
                  <Skeleton className="h-4 w-2/3 bg-accent/10" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}