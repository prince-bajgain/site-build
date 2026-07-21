import { Skeleton } from "@/components/ui/skeleton";

export default function GuestNoteSectionSkeleton() {
  return (
    <section className="w-full bg-secondary py-20 lg:py-24 overflow-hidden">
      <div className="container mx-auto flex flex-col items-center text-center">

        <Skeleton className="h-3 w-40 mb-8 bg-white/20" />

        {/* Quote skeleton */}
        <div className="flex flex-col items-center gap-3 w-full max-w-2xl">
          <Skeleton className="h-5 w-full bg-white/20" />
          <Skeleton className="h-5 w-5/6 bg-white/20" />
          <Skeleton className="h-5 w-2/3 bg-white/20" />
        </div>

        {/* User skeleton */}
        <div className="flex items-center gap-3 mt-8">
          <Skeleton className="w-9 h-9 rounded-full bg-white/20" />
          <Skeleton className="h-3 w-24 bg-white/20" />
        </div>

        {/* Navigation Buttons skeleton */}
        <div className="flex items-center gap-4 mt-14">
          <Skeleton className="h-12 w-12 rounded-full bg-white/20" />
          <Skeleton className="h-12 w-12 rounded-full bg-white/20" />
        </div>

      </div>
    </section>
  );
}