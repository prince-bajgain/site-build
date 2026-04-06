"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  ChevronsLeft,
  ChevronDown,
  Globe,
  HandPlatter,
  LayoutDashboard,
  ReceiptText,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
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

const topNavigation = [
  { title: "Dashboard", href: "/superadmin/dashboard", icon: LayoutDashboard },
  { title: "Templates", href: "/superadmin/templates", icon: LayoutTemplate },
  { title: "Clients", href: "/superadmin/clients", icon: Users },
  { title: "Staff", href: "/superadmin/staff", icon: Users },
  { title: "Plans", href: "/superadmin/plans", icon: BriefcaseBusiness },
  { title: "SEO", href: "/superadmin/seo", icon: ShieldCheck },
  { title: "Domain", href: "/superadmin/domain", icon: Globe },
]

const bottomNavigation = [{ title: "Settings", href: "/superadmin/settings", icon: Settings }]

function matchesPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function SuperAdminSidebar() {
  const pathname = usePathname()
  const { toggleSidebar } = useSidebar()
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-r border-border">
      <SidebarHeader className="h-16 justify-center border-b border-border px-4 py-0 group-data-[collapsible=icon]:px-2">
        <div className="flex items-center justify-between gap-2 px-2 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <Link href="/dashboard" className="flex min-w-0 items-center gap-2 group-data-[collapsible=icon]:hidden">
            <Image src="/icons/icon.png" alt="Youth IT" width={32} height={32} className="rounded-md" />
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-sm font-semibold leading-tight">Youth IT</p>
            </div>
          </Link>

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

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="hidden group-data-[collapsible=icon]:inline-flex group-data-[collapsible=icon]:size-10"
            aria-label="Expand sidebar"
          >
            <Image src="/icons/icon.png" alt="Expand sidebar" width={26} height={26} className="rounded-sm" />
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 pt-3">
        <SidebarMenu>
          {topNavigation.map((item) => {
            const active = matchesPath(pathname, item.href || "")
            const Icon = item.icon
            const hasSub = "sub" in item && Array.isArray(item.sub)
            const isExpanded = expandedItems[item.title]

            if (hasSub) {
              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    onClick={() => toggleExpand(item.title)}
                    className="cursor-pointer"
                    tooltip={item.title}
                  >
                    <Icon className="size-4" />
                    <span>{item.title}</span>
                    <ChevronDown
                      className={`ml-auto size-4 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </SidebarMenuButton>
                  {isExpanded && (
                    <SidebarMenuSub>
                      {(item.sub as any[]).map((subItem) => {
                        const subActive = matchesPath(pathname, subItem.href)
                        return (
                          <SidebarMenuSubItem key={subItem.href}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={subActive}
                            >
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
                <SidebarMenuButton asChild tooltip={item.title} isActive={active}>
                  <Link href={item.href!}>
                    <Icon className="size-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="px-2 pb-3">
        <SidebarMenu>
          {bottomNavigation.map((item) => {
            const active = matchesPath(pathname, item.href)
            const Icon = item.icon

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild tooltip={item.title} isActive={active}>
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
