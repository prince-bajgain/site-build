import { Skeleton } from "@/components/ui/skeleton";

const aspectMap = {
  tall: "aspect-[3/4]",
  wide: "aspect-[4/3]",
  square: "aspect-square",
};

export default function GallerySectionSkeleton() {
  const aspectRatios: ("wide" | "tall" | "square")[] = ["wide", "tall", "square"];

  return (
    <div
      className="pb-3 gap-x-1.25 md:gap-x-2 *:mb-1.25 md:*:mb-2"
      style={{ columns: "3 180px" }}
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} className="break-inside-avoid">
          <Skeleton
            className={`w-full rounded-none bg-accent/10 ${
              aspectMap[aspectRatios[i % 3]]
            }`}
          />
        </div>
      ))}
    </div>
  );
}