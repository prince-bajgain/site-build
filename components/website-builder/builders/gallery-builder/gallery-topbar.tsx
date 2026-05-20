"use client"

import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

type GalleryCategory = {
  name: string
  slug: string
}

type GalleryTopbarProps = {
  categories?: GalleryCategory[]
  activeCategory?: string
  onCategoryChange?: (category: string) => void
  onAddCategory?: () => void
  onAddImage?: () => void
}

export default function GalleryTopbar({
  categories = [],
  activeCategory = "All",
  onCategoryChange,
  onAddCategory,
  onAddImage,
}: GalleryTopbarProps) {
  const tabs = [{ name: "All", slug: "All" }, ...categories]

  return (
    <div className="flex flex-col gap-0 overflow-hidden rounded-t-sm border-none bg-white shadow-none ring-1 ring-neutral-4">
      <div className="flex flex-wrap items-center justify-between gap-4 px-4 pt-3">
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto rounded-none bg-neutral-2 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.slug}
              onClick={() => onCategoryChange?.(tab.slug)}
              className={
                "flex shrink-0 items-center gap-2 rounded-none px-4 py-2 text-sm font-medium transition-all " +
                (activeCategory === tab.slug
                  ? "border-b-2 border-primary-6 bg-white text-neutral-10"
                  : "text-neutral-6 hover:text-neutral-8")
              }
            >
              <span>{tab.name}</span>
            </button>
          ))}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-3">
          <Button
            variant="outline"
            className="h-10 rounded-md border-neutral-4 bg-neutral-2 px-4 text-sm font-medium text-neutral-8 hover:bg-neutral-3"
            onClick={() => onAddCategory?.()}
          >
            <Plus className="mr-2 size-4" />
            Add Category
          </Button>

          <Button
            className="h-10 rounded-md bg-primary-6 px-4 text-sm font-medium text-white hover:bg-primary-7"
            onClick={() => onAddImage?.()}
          >
            <Plus className="mr-2 size-4" />
            Add Image
          </Button>
        </div>
      </div>
    </div>
  )
}