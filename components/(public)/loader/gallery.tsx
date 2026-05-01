export const GallerySkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div
        key={i}
        className="w-full aspect-4/3 bg-gray-200 animate-pulse"
      />
    ))}
  </div>
);