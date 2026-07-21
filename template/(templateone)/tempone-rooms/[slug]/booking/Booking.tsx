import { Skeleton } from "@/components/ui/skeleton";

export default function TempOneRoomBookingPageSkeleton() {
  return (
    <div>
      {/* Banner skeleton */}
      <Skeleton className="w-full h-64 md:h-80 rounded-none bg-secondary/90" />

      <div className="bg-background min-h-screen py-10 px-4 font-serif">

        {/* Step Indicator skeleton */}
        <div className="flex items-center justify-center mb-10">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <Skeleton className="w-10 h-10 rounded-none bg-secondary/90" />
                <Skeleton className="h-2.5 w-16 bg-secondary/90" />
              </div>
              {i < 1 && <div className="w-20 h-px bg-secondary/20 mb-5 mx-2" />}
            </div>
          ))}
        </div>

        {/* Main Content skeleton */}
        <div className="max-w-2xl mx-auto bg-background border border-secondary/5 p-10">
          <Skeleton className="h-6 w-32 mb-7 bg-secondary/90" />

          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <Skeleton className="h-3 w-20 mb-2 bg-secondary/90" />
              <Skeleton className="h-12 w-full rounded-2xl bg-secondary/90" />
            </div>
            <div>
              <Skeleton className="h-3 w-20 mb-2 bg-secondary/90" />
              <Skeleton className="h-12 w-full rounded-2xl bg-secondary/90" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <Skeleton className="h-3 w-20 mb-2 bg-secondary/90" />
              <Skeleton className="h-8 w-full bg-secondary/90" />
            </div>
            <div>
              <Skeleton className="h-3 w-24 mb-2 bg-secondary/90" />
              <Skeleton className="h-8 w-full bg-secondary/90" />
            </div>
          </div>

          <div className="flex justify-end">
            <Skeleton className="h-9 w-28 bg-secondary/90" />
          </div>
        </div>

      </div>
    </div>
  );
}