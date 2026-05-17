"use client"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import type { MenuRow } from "@/lib/client/restro/restro.data"
import { cn } from "@/lib/utils"
import MenuTable from "./restro-table"

type MenuPanelProps = {
  rows: MenuRow[]
  categories?: string[]
  activeCategory?: string
  onCategoryChange?: (category: string) => void
  vegFilter?: "all" | "veg" | "non-veg"
  onVegFilterChange?: (value: "all" | "veg" | "non-veg") => void
  onViewDetails?: (id: string) => void
  onEditDetails?: (id: string) => void
  onToggleVisibility?: (id: string) => void
}

export function MenuPanel({ rows, categories = [], activeCategory = "All", onCategoryChange, vegFilter = "all", onVegFilterChange, onViewDetails, onEditDetails, onToggleVisibility }: MenuPanelProps) {
  const tabs = ["All", ...categories]

  const counts = tabs.reduce<Record<string, number>>((acc, tab) => {
    acc[tab] = rows.filter((r) => (tab === "All" ? true : (r.category || "") === tab)).length
    return acc
  }, {})

  return (
    <div className="flex flex-col gap-0 rounded-t-sm border-none bg-white shadow-none ring-1 ring-neutral-4 overflow-hidden">
      <div className="flex flex-wrap items-center gap-10 pt-3 px-4">
        <div className="flex items-center gap-2 p-1 bg-neutral-2 rounded-none">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onCategoryChange?.(tab)}
              className={"flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-none transition-all " + (activeCategory === tab ? "bg-white text-neutral-10 border-b-2 border-primary-6" : "text-neutral-6 hover:text-neutral-8")}
            >
              <span>{tab}</span>
              {counts[tab] > 0 ? (
                <span className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-primary-6 text-[11px] text-white">
                  {counts[tab]}
                </span>
              ) : null}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-5 px-3 py-2.5 rounded-sm bg-neutral-1 border border-neutral-4">
          <span className={"text-sm font-medium " + (vegFilter === "veg" ? "text-primary-7" : "text-neutral-8")}>Veg</span>
          <label className="inline-flex items-center">
            <input type="checkbox" checked={vegFilter === "veg"} onChange={(e) => onVegFilterChange?.(e.target.checked ? "veg" : "non-veg")} className="sr-only" />
            <div className={"w-12 h-6 rounded-full relative transition-colors " + (vegFilter === "veg" ? "bg-primary-6" : "bg-neutral-3") }>
              <div className={"absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform " + (vegFilter === "veg" ? "translate-x-6" : "translate-x-0")} />
            </div>
          </label>
        </div>
      </div>

      <div className="p-0 overflow-x-auto rounded-none mt-3 border-t border-border">
        <MenuTable 
          rows={rows} 
          onViewDetails={onViewDetails}
          onEditDetails={onEditDetails}
          onToggleVisibility={onToggleVisibility}
        />
      </div>
    </div>
  )
}

