"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import {
  BarChart3,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

const topNavigation = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    title: "Website Builder",
    icon: Wrench,
    sub: [
      { title: "Home", href: "/website-builder/home" },
      { title: "About Us", href: "/website-builder/about-us" },
      { title: "Rooms & Suites", href: "/website-builder/rooms-suites" },
      { title: "Restaurant & Menu", href: "/website-builder/restaurant-menu" },
      { title: "Facilities", href: "/website-builder/facilities" },
      { title: "Gallery", href: "/website-builder/gallery" },
      { title: "Privacy Policy", href: "/website-builder/privacy-policy" },
      { title: "Terms & Conditions", href: "/website-builder/terms-conditions" },
    ],
  },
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
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-r border-border">
      <SidebarHeader className="h-16 justify-center border-b border-border px-4 py-0">
        <Link href="/dashboard" className="flex items-center gap-2 px-2 py-1">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <MonitorSmartphone className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight">Youth IT</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 pt-3">
        <SidebarMenu>
          {topNavigation.map((item) => {
            const active = matchesPath(pathname, item.href || "")
            const Icon = item.icon
            const hasSub = "sub" in item && item.sub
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
                      {item.sub.map((subItem) => {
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
