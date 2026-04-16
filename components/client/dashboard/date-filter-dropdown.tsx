"use client"

import { useMemo, useState } from "react"

import { Calendar, Check, ChevronDown } from "lucide-react"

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
  const selectedValue = value ?? internalValue

  const selectedLabel = useMemo(() => {
    if (selectedValue === "custom") {
      return customRangeLabel
    }

    return dateFilterLabelMap[selectedValue]
  }, [selectedValue, customRangeLabel])

  const handleSelect = (nextValue: DateFilterValue) => {
    if (value === undefined) {
      setInternalValue(nextValue)
    }

    onValueChange?.(nextValue)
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
            <Calendar className="size-4 shrink-0" />
            <span className="truncate">{selectedLabel}</span>
          </span>
          <ChevronDown className="size-4 shrink-0" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-72 rounded-sm border-border/50 bg-popover p-3"
      >
        <div className="space-y-2">
          {dateFilterOptions.map((option) => {
            const isSelected = option.value === selectedValue

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                className={cn(
                  "flex w-full items-center justify-between rounded-sm px-4 py-2.5 text-left text-sm font-medium transition-colors",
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
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
