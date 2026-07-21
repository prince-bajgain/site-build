import { Skeleton } from "@/components/ui/skeleton";

export default function RoomDetailsSkeleton() {
  return (
    <section className="w-full bg-white py-10 lg:py-14">
      <div className="mx-auto flex container flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <div className="flex flex-1 flex-col gap-8">
          <div className="flex flex-col gap-2">
            <Skeleton className="h-9 sm:h-10 w-2/3 bg-accent/10" />
            <Skeleton className="h-4 w-40 bg-accent/10" />
          </div>

          <div className="flex flex-col gap-3">
            <Skeleton className="h-5 w-24 bg-accent/10" />
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-4 w-full bg-accent/10" />
              ))}
            </div>
          </div>
        </div>

        <div className="w-full rounded-none border border-[#e8e5e0] p-6 lg:w-95 lg:shrink-0">
          <Skeleton className="h-3 w-24 mb-2 bg-accent/10" />
          <Skeleton className="h-10 w-40 mb-6 bg-accent/10" />

          <div className="flex flex-col gap-3">
            <Skeleton className="h-12 w-full rounded-none bg-accent/10" />
            <Skeleton className="h-12 w-full rounded-none bg-accent/10" />
          </div>
        </div>
      </div>
    </section>
  );
}