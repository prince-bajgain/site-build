import { Skeleton } from "@/components/ui/skeleton";

export default function RoomsGridSectionSkeleton() {
  return (
    <section className="w-full px-5 lg:px-20">
      {/* Category filter skeleton */}
      <div className="flex flex-wrap justify-center gap-0.5 px-4 py-10 lg:py-14">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-24 mx-0.5 rounded-none bg-accent/10" />
        ))}
      </div>

      {/* Room cards skeleton */}
      <div
        className="grid grid-cols-1 gap-4 lg:gap-8 sm:grid-cols-2"
        style={{ padding: "0 1px" }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col">
            {/* Image */}
            <Skeleton className="aspect-5/3 w-full rounded-none bg-accent/10" />

            <div className="flex flex-col gap-3 p-4">
              {/* Room name */}
              <Skeleton className="h-6 w-2/3 bg-accent/10" />

              {/* Amenities */}
              <div className="flex flex-wrap gap-x-1.5 gap-y-1">
                <Skeleton className="h-4 w-16 bg-accent/10" />
                <Skeleton className="h-4 w-20 bg-accent/10" />
                <Skeleton className="h-4 w-14 bg-accent/10" />
              </div>

              {/* Price row */}
              <div className="flex items-center justify-between border-t border-primary/40 pt-3">
                <Skeleton className="h-5 w-24 bg-accent/10" />
                <Skeleton className="h-10 w-28 rounded-none bg-accent/10" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}