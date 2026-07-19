import Container from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

const steps = ["Room Details", "Guest Info"];

const RoomBookingSkeleton = () => {
  return (
    <div>
      {/* Banner skeleton */}
      <div className="w-full h-[280px] md:h-[340px] bg-accent/10 animate-pulse relative overflow-hidden">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <Skeleton className="h-8 w-56 bg-white/20" />
        </div>
      </div>

      <div className="min-h-screen py-10 px-4 font-serif">
        {/* Step indicator skeleton */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((_, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center gap-1.5">
                <Skeleton className="w-10 h-10 rounded-none" />
                <Skeleton className="h-2 w-14" />
              </div>
              {i < steps.length - 1 && (
                <Skeleton className="w-20 h-px mb-5 mx-1 rounded-none" />
              )}
            </div>
          ))}
        </div>

        {/* Form card skeleton */}
        <Container>
          <div className="max-w-3xl mx-auto bg-background/20 border border-accent/5 p-10">
            <Skeleton className="h-6 w-40 mb-7" />

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <Skeleton className="h-3 w-24 mb-2" />
                <Skeleton className="h-12 w-full rounded-2xl" />
              </div>
              <div>
                <Skeleton className="h-3 w-24 mb-2" />
                <Skeleton className="h-12 w-full rounded-2xl" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <Skeleton className="h-3 w-24 mb-2" />
                <Skeleton className="h-9 w-full rounded-none" />
              </div>
              <div>
                <Skeleton className="h-3 w-28 mb-2" />
                <Skeleton className="h-9 w-full rounded-none" />
              </div>
            </div>

            <div className="flex justify-end">
              <Skeleton className="h-9 w-28 rounded-none" />
            </div>
          </div>
        </Container>
      </div>
    </div>
  );
};

export default RoomBookingSkeleton;