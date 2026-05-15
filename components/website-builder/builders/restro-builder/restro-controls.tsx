"use client"

import { Search, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface RestroControlsProps {
  onSearchChange?: (value: string) => void
  onAddCategory?: () => void
  onAddDish?: () => void
}

export default function RestroControls({ onSearchChange, onAddCategory, onAddDish }: RestroControlsProps) {
  const [q, setQ] = useState("")

  const handleChange = (v: string) => {
    setQ(v)
    onSearchChange?.(v)
  }

  return (
    <div className="flex items-center gap-3">
      <div className="relative min-w-0 flex-1 sm:w-64">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-neutral-5" />
        <Input
          value={q}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search Dish"
          className="h-10 rounded-none border-neutral-4 bg-neutral-1 pl-9 text-sm"
        />
      </div>

      <Button variant="outline" className="h-10 border-neutral-4 bg-neutral-2 px-4 text-sm font-medium text-neutral-8 hover:bg-neutral-3 rounded-md" onClick={() => onAddCategory?.()}>
        <Plus className="mr-2 size-4" />
        Add New Category
      </Button>

      <Button onClick={() => onAddDish?.()} className="h-10 bg-primary-6 px-4 text-sm font-medium text-white hover:bg-primary-7 rounded-md">
        <Plus className="mr-2 size-4" />
        Add New Dish
      </Button>
    </div>
  )
}
