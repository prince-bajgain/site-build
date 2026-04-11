"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  BriefcaseBusiness,
  ChevronsLeft,
  ChevronDown,
  Globe,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
  LayoutTemplate,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const topNavigation = [
  { title: "Dashboard", href: "/superadmin/dashboard", icon: LayoutDashboard },
  { title: "Templates",  href: "/superadmin/templates",  icon: LayoutTemplate  },
  { title: "Clients",    href: "/superadmin/clients",    icon: Users           },
  { title: "Plans",      href: "/superadmin/plans",      icon: BriefcaseBusiness },
  { title: "Staff",      href: "/superadmin/staff",      icon: Users           },
  { title: "SEO",        href: "/superadmin/seo",        icon: ShieldCheck     },
  { title: "Domain",     href: "/superadmin/domain",     icon: Globe           },
]

const bottomNavigation = [
  { title: "Settings", href: "/superadmin/settings", icon: Settings },
]

function matchesPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function SuperAdminSidebar() {
  const pathname = usePathname()
  const { toggleSidebar } = useSidebar()
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const toggleExpand = (title: string) =>
    setExpandedItems((prev) => ({ ...prev, [title]: !prev[title] }))

  return (
    <Sidebar
      collapsible="icon"
      variant="sidebar"
      className="border-r border-border bg-white"
    >
      {/* ── Header / Logo ── */}
      <SidebarHeader className="h-16 justify-center border-b border-border px-4 py-0 group-data-[collapsible=icon]:px-2">
        <div className="flex items-center justify-between gap-2 px-2 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <Link
            href="/superadmin/dashboard"
            className="flex min-w-0 items-center gap-2 group-data-[collapsible=icon]:hidden"
          >
            <Image
              src="/icons/icon.png"
              alt="Youth IT"
              width={28}
              height={28}
              className="rounded-md"
            />
            <p className="truncate text-lg font-bold text-primary-6 leading-tight">
             Sajilo Webs
            </p>
          </Link>

          {/* Collapse button — expanded state */}
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            onClick={toggleSidebar}
            className="hidden md:inline-flex group-data-[collapsible=icon]:hidden"
            aria-label="Collapse sidebar"
          >
            <ChevronsLeft className="size-4" />
          </Button>

          {/* Logo icon — collapsed state */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="hidden group-data-[collapsible=icon]:inline-flex group-data-[collapsible=icon]:size-10"
            aria-label="Expand sidebar"
          >
            <Image
              src="/public/icons/icon.png"
              alt="Expand sidebar"
              width={26}
              height={26}
              className="rounded-sm"
            />
          </Button>
        </div>
      </SidebarHeader>

      {/* ── Nav items ── */}
      <SidebarContent className="px-3 pt-4">
        <SidebarMenu className="gap-0.5">
          {topNavigation.map((item) => {
            const active = matchesPath(pathname, item.href)
            const Icon = item.icon
            const hasSub = "sub" in item && Array.isArray((item as any).sub)
            const isExpanded = expandedItems[item.title]

            if (hasSub) {
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => toggleExpand(item.title)}
                    tooltip={item.title}
                    className={cn(
                      "cursor-pointer rounded-sm px-3 py-3 text-base font-semibold text-gray-600 transition-colors",
                      "hover:bg-primary-1 hover:text-primary-6",
                    )}
                  >
                    <Icon className="size-4" />
                    <span>{item.title}</span>
                    <ChevronDown
                      className={cn(
                        "ml-auto size-4 transition-transform",
                        isExpanded && "rotate-180"
                      )}
                    />
                  </SidebarMenuButton>
                  {isExpanded && (
                    <SidebarMenuSub>
                      {((item as any).sub as any[]).map((subItem: any) => {
                        const subActive = matchesPath(pathname, subItem.href)
                        return (
                          <SidebarMenuSubItem key={subItem.href}>
                            <SidebarMenuSubButton asChild isActive={subActive}>
                              <Link href={subItem.href}>{subItem.title}</Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )
                      })}
                    </SidebarMenuSub>
                  )}
                </SidebarMenuItem>
              )
            }

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  isActive={active}
                  className={cn(
                    "rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary-1 text-primary-6 [&>svg]:text-primary-6"
                      : "text-primary-6 hover:bg-primary-1 hover:text-primary-6 [&>svg]:text-primary-6 hover:[&>svg]:text-primary-6"
                  )}
                >
                  <Link href={item.href}>
                    <Icon className="size-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      {/* ── Footer / Settings ── */}
      <SidebarFooter className="px-3 pb-4">
        <SidebarMenu>
          {bottomNavigation.map((item) => {
            const active = matchesPath(pathname, item.href)
            const Icon = item.icon
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  tooltip={item.title}
                  isActive={active}
                  className={cn(
                    "rounded-sm px-3 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary-1 text-primary-6 [&>svg]:text-primary-6"
                      : "text-primary-6 hover:bg-primary-1 hover:text-primary-6 [&>svg]:text-primary-6 hover:[&>svg]:text-primary-6"
                  )}
                >
                  <Link href={item.href}>
                    <Icon className="size-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
