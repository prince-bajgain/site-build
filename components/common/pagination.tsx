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

  return (
    <div className="flex items-center gap-1.5">
      {/* Prev */}
      <Button
        variant="outline"
        size="icon"
        className="size-8 border-gray-200 rounded-none"
        onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="size-4" />
      </Button>

      {/* Page Numbers */}
      {[...Array(totalPages)].map((_, i) => {
        const page = i + 1
        const isActive = currentPage === page

        return (
          <Button
            key={page}
            variant={isActive ? "default" : "outline"}
            size="icon"
            className={`size-8 text-sm font-medium rounded-none ${
              isActive
                ? "bg-[#18349B] hover:bg-[#18349B] border-[#18349B] text-white"
                : "border-gray-200 text-gray-600"
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        )
      })}

      {/* Next */}
      <Button
        variant="outline"
        size="icon"
        className="size-8 border-gray-200 rounded-none"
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