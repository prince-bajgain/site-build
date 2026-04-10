import { cn } from "@/lib/utils"

export function DomainFilters({ filter, setFilter }: any) {
  const filters = ["All", "Active", "Pending"]

  return (
    <div className="flex gap-2">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={cn(
            "px-4 py-1 rounded",
            filter === f ? "bg-black text-white" : "text-gray-500"
          )}
        >
          {f}
        </button>
      ))}
    </div>
  )
}