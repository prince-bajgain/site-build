"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages === 0) return null

  const paginationItems: Array<number | "ellipsis"> = (() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1)
    }

    if (currentPage <= 4) {
      return [1, 2, 3, 4, "ellipsis", totalPages]
    }

    if (currentPage >= totalPages - 3) {
      return [1, "ellipsis", totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
    }

    return [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages]
  })()

  return (
    <div className="flex items-center justify-center gap-1.5">
      {/* Prev */}
      <Button
        variant="outline"
        size="icon"
        className="size-8 rounded-sm cursor-poism cursor-pointer border-neutral-4"
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="size-4" />
      </Button>

      {/* Page Numbers */}
      {paginationItems.map((item, index) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="flex size-8 items-center justify-center rounded- cur bordersm cursor-pointerder-neutral-4 bg-background text-sm text-neutral-7"
            >
              ...
            </span>
          )
        }

        const isActive = currentPage === item

        return (
          <Button
            key={item}
            variant={isActive ? "default" : "outline"}
            size="icon"
            className={`size-8 rounded-sm text-sm font-medium ${isActive
              ? "border-primary-6 bg-primary-6 text-neutral-1 hover:bg-primary-6"
              : "border-neutral-4 text-neutral-8"
              }`}
            onClick={() => onPageChange(item)}
          >
            {item}
          </Button>
        )
      })}

      {/* Next */}
      <Button
        variant="outline"
        size="icon"
        className="size-8 rounded-sm cursor-pointer border-neutral-4"
        onClick={() =>
          onPageChange(Math.min(currentPage + 1, totalPages))
        }
        disabled={currentPage === totalPages}
      >
        <ChevronRight className="size-4" />
      </Button>
    </div>
  )
}