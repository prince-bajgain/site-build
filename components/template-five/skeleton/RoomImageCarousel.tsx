import { Skeleton } from "@/components/ui/skeleton";

export default function RoomImageCarouselSkeleton() {
  return (
    <div className="pt-27">
      <div className="relative h-100 w-full overflow-hidden bg-black sm:h-125 lg:h-145">
        <Skeleton className="absolute inset-0 h-full w-full rounded-none bg-white/10" />

        {/* Prev button placeholder */}
        <div className="absolute left-4 top-1/2 h-10 w-10 -translate-y-1/2 border border-white/20 bg-white/5" />

        {/* Next button placeholder */}
        <div className="absolute right-4 top-1/2 h-10 w-10 -translate-y-1/2 border border-white/20 bg-white/5" />

        {/* Dot indicators placeholder */}
        <div className="absolute right-5 top-5 flex gap-1.5">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-2 w-2 bg-white/20" />
          ))}
        </div>
      </div>
    </div>
  );
}