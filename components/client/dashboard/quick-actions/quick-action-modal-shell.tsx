import type { ReactNode } from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type QuickActionTab = {
  id: string
  label: string
}

type QuickActionRoomOption = {
  value: string
  label: string
}

type QuickActionModalShellProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  tabs?: readonly QuickActionTab[]
  activeTab?: string
  onTabChange?: (tabId: string) => void
  selectLabel: string
  selectedRoom: string
  onSelectedRoomChange: (value: string) => void
  roomOptions: QuickActionRoomOption[]
  roomSelectId: string
  selectPlaceholder?: string
  children: ReactNode
}

export function QuickActionModalShell({
  open,
  onOpenChange,
  title,
  description,
  tabs,
  activeTab,
  onTabChange,
  selectLabel,
  selectedRoom,
  onSelectedRoomChange,
  roomOptions,
  roomSelectId,
  selectPlaceholder = "Choose room",
  children,
}: QuickActionModalShellProps) {
  const showTabs = Boolean(tabs?.length)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] max-w-[calc(100%-2rem)] gap-3 overflow-y-auto rounded-none p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:h-0 [&::-webkit-scrollbar]:w-0 sm:max-w-140 sm:p-5" showCloseButton>
        <DialogHeader className="gap-0 border-b border-border pb-3">
          <DialogTitle className="text-2xl font-semibold text-foreground">{title}</DialogTitle>
          <DialogDescription className="sr-only">{description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {showTabs && tabs && onTabChange && (
            <div className="flex items-center gap-8 border-b border-border">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onTabChange(tab.id)}
                  className={`-mb-px border-b pb-2 text-base transition-colors ${
                    activeTab === tab.id
                      ? "border-foreground font-medium text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="space-y-2">
            <label htmlFor={roomSelectId} className="text-sm text-neutral-8">
              {selectLabel}
            </label>

            <Select
              value={selectedRoom || undefined}
              onValueChange={onSelectedRoomChange}
              disabled={roomOptions.length === 0}
            >
              <SelectTrigger
                id={roomSelectId}
                className="h-10 rounded-none border border-border/60 text-sm shadow-none outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 data-[state=open]:ring-0"
              >
                <SelectValue placeholder={selectPlaceholder} />
              </SelectTrigger>
              <SelectContent>
                {roomOptions.map((room) => (
                  <SelectItem key={room.value} value={room.value}>
                    {room.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {children}
        </div>
      </DialogContent>
    </Dialog>
  )
}
