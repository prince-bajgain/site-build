"use client"

import type { LucideIcon } from "lucide-react"
import { MoreVertical } from "lucide-react"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export type TableActionDropdownItem = {
    label: string
    icon: LucideIcon
    destructive?: boolean
    onSelect?: () => void
}

type TableActionDropdownProps = {
    items: TableActionDropdownItem[]
    ariaLabel?: string
    contentClassName?: string
    triggerClassName?: string
}

export default function TableActionDropdown({
    items,
    ariaLabel = "Open actions",
    contentClassName,
    triggerClassName,
}: TableActionDropdownProps) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label={ariaLabel}
                    data-row-action-trigger="true"
                    onMouseDown={(event) => event.stopPropagation()}
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={(event) => event.stopPropagation()}
                    onKeyDown={(event) => event.stopPropagation()}
                    className={cn(
                        "ml-auto rounded-sm p-1 text-foreground/70 transition-colors hover:bg-muted hover:text-foreground",
                        triggerClassName
                    )}
                >
                    <MoreVertical className="size-4" />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className={cn("w-56 min-w-56 rounded-sm", contentClassName)}>
                {items.map((item) => {
                    const Icon = item.icon

                    return (
                        <DropdownMenuItem
                            key={item.label}
                            variant={item.destructive ? "destructive" : "default"}
                            className="rounded-sm"
                            onSelect={item.onSelect}
                        >
                            <Icon className="size-4" />
                            {item.label}
                        </DropdownMenuItem>
                    )
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
