"use client"

import { useMemo, useState } from "react"

import { Calendar as CalendarIcon, Check, ChevronDown } from "lucide-react"
import Calendar from "react-calendar"
import "react-calendar/dist/Calendar.css"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export type DateFilterValue =
  | "all-time"
  | "today"
  | "yesterday"
  | "this-month"
  | "this-year"
  | "custom"

type DateFilterDropdownProps = {
  value?: DateFilterValue
  onValueChange?: (value: DateFilterValue) => void
  customRangeLabel?: string
  className?: string
}

const dateFilterOptions: Array<{ value: DateFilterValue; label: string }> = [
  { value: "all-time", label: "All Time" },
  { value: "today", label: "Today" },
  { value: "yesterday", label: "Yesterday" },
  { value: "this-month", label: "This Month" },
  { value: "this-year", label: "This Year" },
  { value: "custom", label: "Custom" },
]

const dateFilterLabelMap: Record<DateFilterValue, string> = {
  "all-time": "All Time",
  today: "Today",
  yesterday: "Yesterday",
  "this-month": "This Month",
  "this-year": "This Year",
  custom: "Custom",
}

export function DateFilterDropdown({
  value,
  onValueChange,
  customRangeLabel = "28 March 2026- 30 March 2026",
  className,
}: DateFilterDropdownProps) {
  const [internalValue, setInternalValue] = useState<DateFilterValue>("today")
  const [customRange, setCustomRange] = useState<[Date | null, Date | null]>([null, null])
  const selectedValue = value ?? internalValue

  const formatDate = (date: Date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })

  const selectedLabel = useMemo(() => {
    if (selectedValue === "custom") {
      if (customRange[0] && customRange[1]) {
        return `${formatDate(customRange[0])} - ${formatDate(customRange[1])}`
      }

      return customRangeLabel
    }

    return dateFilterLabelMap[selectedValue]
  }, [selectedValue, customRangeLabel, customRange])

  const handleSelect = (nextValue: DateFilterValue) => {
    if (value === undefined) {
      setInternalValue(nextValue)
    }

    onValueChange?.(nextValue)
  }

  const handleCustomRangeChange = (nextValue: unknown) => {
    if (Array.isArray(nextValue)) {
      setCustomRange([
        nextValue[0] instanceof Date ? nextValue[0] : null,
        nextValue[1] instanceof Date ? nextValue[1] : null,
      ])
      return
    }

    if (nextValue instanceof Date) {
      setCustomRange([nextValue, null])
      return
    }

    setCustomRange([null, null])
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "inline-flex h-9 min-w-0 flex-1 items-center justify-between gap-2 rounded-none border border-border/40 bg-card px-3 text-sm text-muted-foreground transition-colors hover:bg-muted/40 sm:min-w-28 sm:flex-none",
            className
          )}
        >
          <span className="flex min-w-0 items-center gap-2">
            <CalendarIcon className="size-4 shrink-0" />
            <span className="truncate">{selectedLabel}</span>
          </span>
          <ChevronDown className="size-4 shrink-0" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className={cn(
          "rounded-sm border-border/50 bg-popover p-2",
          selectedValue === "custom" ? "w-72" : "w-56"
        )}
      >
        <div className="h-30 space-y-2 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {dateFilterOptions.map((option) => {
            const isSelected = option.value === selectedValue

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                className={cn(
                  "flex h-9 w-full items-center justify-between rounded-sm px-3 py-1.5 text-left text-base font-normal transition-colors",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {option.label}
                {isSelected ? <Check className="size-4" /> : <span className="size-4" />}
              </button>
            )
          })}

        </div>

        {selectedValue === "custom" && (
          <div className="mt-2 border-t border-border/60 pt-2">
            <Calendar
              selectRange
              value={customRange}
              onChange={handleCustomRangeChange}
              className="w-full! border-none text-sm"
            />
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
