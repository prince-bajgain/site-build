import { Skeleton } from "@/components/ui/skeleton";

export default function LuxuryRoomsSectionSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="relative h-[40vh] md:h-[60vh] overflow-hidden">
          <Skeleton className="absolute inset-0 w-full h-full rounded-none bg-secondary/90" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 gap-2">
            <Skeleton className="h-3 w-32 bg-primary" />
            <Skeleton className="h-8 w-40 bg-primary" />
          </div>
        </div>
      ))}
    </div>
  );
}