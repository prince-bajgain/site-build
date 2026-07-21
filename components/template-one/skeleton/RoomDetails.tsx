import { Skeleton } from "@/components/ui/skeleton";

export default function RoomDetailsSkeleton() {
  return (
    <div className="bg-background">
      {/* ── Gallery Section skeleton ── */}
      <section className="py-30 md:py-35 lg:py-40 -mb-20">
        <div className="container max-auto">
          <div className="grid grid-cols-1 md:grid-cols-[3fr_1fr] gap-3">

            {/* Main image skeleton */}
            <Skeleton className="h-62.5 md:h-100 lg:h-112.5 w-full rounded-none bg-secondary/90" />

            {/* Thumbnail column skeleton */}
            <div className="hidden md:grid grid-rows-2 gap-3 h-62.5 md:h-100 lg:h-112.5">
              <Skeleton className="h-full w-full rounded-none bg-secondary/90" />
              <Skeleton className="h-full w-full rounded-none bg-secondary/90" />
            </div>

          </div>
        </div>
      </section>

      {/* ── Details Section skeleton ── */}
      <section className="pb-8">
        <div className="container max-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <Skeleton className="h-8 md:h-9 w-64 mb-4 bg-secondary/90" />

              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-20 bg-secondary/90" />
                <Skeleton className="h-4 w-24 bg-secondary/90" />
              </div>

              {/* Facilities skeleton */}
              <div className="mt-6">
                <Skeleton className="h-7 w-32 mb-3 bg-secondary/90" />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-4">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Skeleton className="w-10 h-10 rounded-full bg-secondary/90" />
                      <Skeleton className="h-4 w-20 bg-secondary/90" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sidebar skeleton */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-neutral-1 border border-[#E9EAEB] p-8">
                <div className="mb-8">
                  <Skeleton className="h-3 w-24 mb-2 bg-secondary/90" />
                  <Skeleton className="h-9 w-48 bg-secondary/90" />
                </div>

                <div className="space-y-4 pt-6">
                  <Skeleton className="w-full h-14 rounded-none bg-secondary/90" />
                  <Skeleton className="w-full h-14 rounded-none bg-secondary/90" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}