"use client"

import { Switch } from "@/components/ui/switch"

export type RoomServiceCategory = "breakfast" | "lunch" | "dinner" | "desserts" | "beverages"

type RoomServiceTab = {
  id: RoomServiceCategory
  label: string
  count?: number
}

type RoomServiceTabBarProps = {
  tabs: RoomServiceTab[]
  activeTab: RoomServiceCategory
  onTabChange: (tab: RoomServiceCategory) => void
  vegOnly: boolean
  onVegOnlyChange: (checked: boolean) => void
}

export function RoomServiceTabBar({
  tabs,
  activeTab,
  onTabChange,
  vegOnly,
  onVegOnlyChange,
}: RoomServiceTabBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-1.5 pt-2.5 pb-3">
      <div className="flex flex-1 flex-wrap items-stretch gap-1.5">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`inline-flex h-12 items-center gap-2 border px-4 text-sm transition-colors ${
                isActive
                  ? "border-border bg-white text-foreground shadow-sm"
                  : "border-transparent bg-muted/40 text-muted-foreground hover:bg-muted"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count ? (
                <span className={`inline-flex min-w-6 items-center justify-center px-1.5 py-0.5 text-[11px] font-semibold text-white ${isActive ? "bg-primary-7" : "bg-primary-7"}`}>
                  {tab.count}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-2 border border-border bg-white px-3 py-2">
        <span className="text-sm text-neutral-8">Veg</span>
        <Switch checked={vegOnly} onCheckedChange={onVegOnlyChange} />
      </div>
    </div>
  )
}
