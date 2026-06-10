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
  Settings2,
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

const mainNavigation = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Bookings", href: "/bookings", icon: ReceiptText },
  { title: "Rooms", href: "/rooms", icon: Building2 },
  { title: "Restaurant & Menu", href: "/restaurant-menu", icon: HandPlatter },
  { title: "Hotel Staff", href: "/hotel-staff", icon: Users },
  { title: "Analytics", href: "/analytics", icon: BarChart3 },
  { title: "Plans", href: "/plans", icon: BriefcaseBusiness },
]

const websiteBuilderNav = {
  title: "Website Builder",
  icon: Wrench,
  sub: [
    { title: "Home", href: "/website-builder/home" },
    { title: "About Us", href: "/website-builder/about-us" },
    { title: "Rooms", href: "/website-builder/rooms" },
    { title: "Restaurant & Menu", href: "/website-builder/restaurant-menu" },
    { title: "Facilities", href: "/website-builder/facilities" },
    { title: "Gallery", href: "/website-builder/gallery" },
    { title: "Privacy Policy", href: "/website-builder/privacy-policy" },
    { title: "Terms & Conditions", href: "/website-builder/terms-conditions" },
  ],
}

const bottomMainNavigation = [
  { title: "SEO", href: "/seo", icon: ShieldCheck },
  { title: "Domain", href: "/domain", icon: Globe },
  { title: "Configure Theme", href: "/configure-theme", icon: Settings2},
]

const bottomNavigation = [{ title: "Settings", href: "/settings", icon: Settings }]

function matchesPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}

function NavItem({ item, pathname }: { item: { title: string; href: string; icon: any }; pathname: string }) {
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
}

export default function ClientSidebar() {
  const pathname = usePathname()
  const { toggleSidebar } = useSidebar()
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({})

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [title]: !prev[title],
    }))
  }

  const isWbExpanded = expandedItems[websiteBuilderNav.title]
  const WbIcon = websiteBuilderNav.icon

  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-r border-border">
      <SidebarHeader className="h-16 justify-center border-b border-border px-4 py-0 group-data-[collapsible=icon]:px-2">
        <div className="flex items-center justify-between gap-2 px-2 py-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <Link href="/dashboard" className="flex min-w-0 items-center gap-2 group-data-[collapsible=icon]:hidden">
            <Image src="/icons/icon.png" alt="Sajilo Webs" width={32} height={32} className="rounded-md" />
            <div className="min-w-0 group-data-[collapsible=icon]:hidden">
              <p className="truncate text-lg font-bold text-primary-6 leading-tight">
              Sajilo Webs
              </p>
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
          {mainNavigation.map((item) => (
            <NavItem key={item.href} item={item} pathname={pathname} />
          ))}
        </SidebarMenu>

        {/* Website Builder section with top border separator */}
        <div className="mt-2 border-t border-border pt-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => toggleExpand(websiteBuilderNav.title)}
                className="cursor-pointer"
                tooltip={websiteBuilderNav.title}
              >
                <WbIcon className="size-4" />
                <span>{websiteBuilderNav.title}</span>
                <ChevronDown
                  className={`ml-auto size-4 transition-transform ${
                    isWbExpanded ? "rotate-180" : ""
                  }`}
                />
              </SidebarMenuButton>
              {isWbExpanded && (
                <SidebarMenuSub>
                  {websiteBuilderNav.sub.map((subItem) => {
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
          </SidebarMenu>
        </div>

        <SidebarMenu>
          {bottomMainNavigation.map((item) => (
            <NavItem key={item.href} item={item} pathname={pathname} />
          ))}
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
