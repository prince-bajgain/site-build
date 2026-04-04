"use client"

import { Bell } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { SidebarTrigger } from "@/components/ui/sidebar"

export default function ClientHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <p className="text-sm font-semibold text-foreground sm:text-base">Dashboard</p>
      </div>

      <div className="flex items-center gap-3">
        <Button size="icon-sm" variant="ghost" aria-label="Notifications">
          <Bell className="size-4" />
        </Button>

        <div className="flex items-center gap-2 rounded-full border border-border px-2 py-1 sm:rounded-md sm:px-3">
          <Avatar size="sm">
            <AvatarFallback>A</AvatarFallback>
          </Avatar>
          <div className="hidden sm:block">
            <p className="text-sm font-medium leading-tight">Aakash Chaudhary</p>
            <p className="text-xs text-muted-foreground leading-tight">Owner</p>
          </div>
        </div>
      </div>
    </header>
  )
}
