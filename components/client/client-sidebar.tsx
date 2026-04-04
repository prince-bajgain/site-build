"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Globe,
  HandPlatter,
  LayoutDashboard,
  MonitorSmartphone,
  ReceiptText,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

const topNavigation = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Website Builder", href: "/website-builder", icon: Wrench },
  { title: "Bookings", href: "/bookings", icon: ReceiptText },
  { title: "Rooms", href: "/rooms", icon: Building2 },
  { title: "Restaurant & Menu", href: "/restaurant-menu", icon: HandPlatter },
  { title: "Hotel Staff", href: "/hotel-staff", icon: Users },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
  { title: "Plans", href: "/plans", icon: BriefcaseBusiness },
  { title: "SEO", href: "/seo", icon: ShieldCheck },
  { title: "Domain", href: "/domain", icon: Globe },
]

const bottomNavigation = [{ title: "Settings", href: "/settings", icon: Settings }]

function matchesPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function ClientSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-r border-border">
      <SidebarHeader className="px-4 pt-4 pb-2">
        <Link href="/dashboard" className="flex items-center gap-2 px-2 py-1">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <MonitorSmartphone className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">Youth IT</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        <SidebarMenu>
          {topNavigation.map((item) => {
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
