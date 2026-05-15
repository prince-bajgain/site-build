"use client"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import type { MenuRow } from "@/lib/client/restro/restro.data"
import type { Menu } from "@/lib/website-builder/restro-menu"
import { cn } from "@/lib/utils"
import MenuTable from "./restro-table"

type MenuPanelProps = {
  rows: MenuRow[]
}

const TABS = [
  { label: "Breakfast", count: 10 },
  { label: "Lunch" },
  { label: "Dinner" },
  { label: "Deserts" },
  { label: "Beverages" },
]

export function MenuPanel({ rows }: MenuPanelProps) {
  const [activeTab, setActiveTab] = useState("Breakfast")

  const mappedValues: Menu[] = rows.map((r) => ({
    id: r.id,
    dish_name: r.dishName,
    price: r.price,
    types: r.types ? [r.types] : [],
    categories: [],
    available: r.available,
  }))

  const handleToggleVisibility = (id: string) => {
    // noop for now; parent component should manage state if needed
  }

  return (
    <div className="flex flex-col gap-0 rounded-t-sm border-none bg-white shadow-none ring-1 ring-neutral-4 overflow-hidden">
        <div className="flex flex-wrap items-center gap-10 pt-3">
          <div className="flex items-center gap-1 p-1 bg-neutral-2 rounded-none">
            {TABS.map((tab) => (
              <button
                key={tab.label}
                onClick={() => setActiveTab(tab.label)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-none transition-all",
                  activeTab === tab.label
                    ? "bg-white text-neutral-10"
                    : "text-neutral-6 hover:text-neutral-8"
                )}
              >
                {tab.label}
                {tab.count && (
                  <span className="flex size-5 items-center justify-center rounded-none bg-primary-6 text-[10px] text-white">
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-5 px-3 py-2.5 rounded-sm bg-neutral-1 border border-neutral-4">
            <span className="text-sm font-medium text-neutral-8">Veg</span>
            <Switch className="data-[state=chzecked]:bg-primary-6" />
          </div>
        </div>

      <div className="p-0 overflow-x-auto rounded-none mt-3 border-t border-border">
        <MenuTable values={mappedValues} onToggleVisibility={handleToggleVisibility} />
      </div>
    </div>
  )
}

