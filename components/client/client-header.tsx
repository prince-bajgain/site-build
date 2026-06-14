"use client";

import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { logout } from "@/store/features/authentication-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Bell, ChevronDown, LogOut, Settings, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  getClientAvatarInitials,
  getClientAvatarSrc,
  getClientDisplayName,
  getClientRoleLabel,
} from "@/utils/client-user-utils";
const routeTitleMap: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/bookings": "Bookings",
  "/rooms": "Rooms",
  "/restaurant-menu": "Restaurant & Menu",
  "/hotel-staff": "Hotel Staff",
  "/analytics": "Analytics",
  "/plans": "Plans",
  "/seo": "SEO",
  "/domain": "Domain",
  "/settings": "Settings",
  "/website-builder/home": "Website Builder - Home",
  "/website-builder/about-us": "Website Builder - About Us",
  "/website-builder/rooms": "Website Builder - Rooms",
  "/website-builder/restaurant-menu": "Website Builder - Restaurant & Menu",
  "/website-builder/facilities": "Website Builder - Facilities",
  "/website-builder/gallery": "Website Builder - Gallery",
  "/website-builder/privacy-policy": "Website Builder - Privacy Policy",
  "/website-builder/terms-conditions": "Website Builder - Terms & Conditions",
};

function toTitleCase(value: string) {
  return value
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function getHeaderTitle(pathname: string) {
  if (routeTitleMap[pathname]) return routeTitleMap[pathname];

  const cleanPath = pathname.split("?")[0];
  const segments = cleanPath.split("/").filter(Boolean);
  if (!segments.length) return "Dashboard";

  const [first, ...rest] = segments;

  if (first === "website-builder") {
    if (!rest.length) return "Website Builder";
    return `Website Builder - ${toTitleCase(rest[rest.length - 1])}`;
  }

  return toTitleCase(segments[segments.length - 1]);
}

export default function ClientHeader() {
  const pathname = usePathname();
  const headerTitle = getHeaderTitle(pathname);
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.authentication.user);
  const displayName = getClientDisplayName(user);
  const roleLabel = getClientRoleLabel(user);
  const avatarSrc = getClientAvatarSrc(user);
  const avatarInitials = getClientAvatarInitials(user);

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-border bg-background px-4 sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <SidebarTrigger className="md:hidden" />
        <p className="truncate text-sm font-semibold text-foreground sm:text-base">
          {headerTitle}
        </p>
      </div>

      <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-3">
        <Button
          onClick={() => router.push("/notification")}
          size="icon-sm"
          variant="ghost"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 rounded-full border border-border px-2 py-1 transition-colors hover:bg-muted sm:rounded-md sm:px-3"
              aria-label="Open profile menu"
            >
              <Avatar size="sm">
                {avatarSrc ? (
                  <AvatarImage src={avatarSrc} alt={displayName} />
                ) : null}
                <AvatarFallback>{avatarInitials}</AvatarFallback>
              </Avatar>
              <div className="hidden text-left sm:block">
                <p className="text-sm font-medium leading-tight">
                  {displayName}
                </p>
                <p className="text-xs text-muted-foreground leading-tight">
                  {roleLabel}
                </p>
              </div>
              <ChevronDown className="size-4 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {/* <DropdownMenuItem onSelect={() => router.push("/settings")}> 
              <User className="size-4" />
              Profile
            </DropdownMenuItem> */}
            <DropdownMenuItem onSelect={() => router.push("/settings")}> 
              <Settings className="size-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onSelect={handleLogout}>
              <LogOut className="size-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
