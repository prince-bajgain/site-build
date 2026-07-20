import { Skeleton } from "@/components/ui/skeleton";

export default function GuestSectionSkeleton() {
  return (
    <section className="bg-background py-14 lg:py-16">
      <div className="container mx-auto">

        {/* Header skeleton */}
        <div className="flex flex-col items-start text-start mb-14">
          <Skeleton className="h-3 w-24 mb-3 bg-accent/10" />
          <Skeleton className="h-10 md:h-12 w-72 bg-accent/10" />
        </div>

        {/* Review Card skeleton */}
        <div className="border border-accent/40 bg-white grid grid-cols-1 lg:grid-cols-[1fr_auto_500px] overflow-hidden">

          {/* Image skeleton */}
          <div className="relative order-1 lg:order-3 h-90 sm:h-100 lg:h-100 lg:min-h-110.5">
            <Skeleton className="absolute inset-0 w-full h-full rounded-none bg-accent/10" />
          </div>

          {/* Divider */}
          <div className="hidden lg:block order-2 w-px bg-accent/20" />

          {/* Quote Section skeleton */}
          <div className="order-3 lg:order-1 flex flex-col justify-center p-5 sm:p-6 bg-accent/5">
            <div className="flex flex-col gap-3 mb-4">
              <Skeleton className="h-5 w-full bg-accent/10" />
              <Skeleton className="h-5 w-full bg-accent/10" />
              <Skeleton className="h-5 w-2/3 bg-accent/10" />
            </div>
            <Skeleton className="h-4 w-32 bg-accent/10" />
          </div>
        </div>

        {/* Navigation skeleton */}
        <div className="flex items-center justify-center gap-3 mt-8">
          <Skeleton className="w-12 h-12 rounded-none bg-accent/10" />
          <Skeleton className="w-12 h-12 rounded-none bg-accent/10" />
        </div>

      </div>
    </section>
  );
}