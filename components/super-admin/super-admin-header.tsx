"use client";

import { useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import { Bell, User, Lock, LogOut } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/store/features/authentication-slice";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ProfileSettingModal } from "@/components/super-admin/profile-setting-modal";
import { ForgotPasswordModal } from "@/components/super-admin/forget-password/forgot-password-modal";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
const routeTitleMap: Record<string, string> = {
  "/superadmin/dashboard": "Dashboard",
  "/superadmin/templates": "Templates",
  "/superadmin/clients": "Clients",
  "/superadmin/staff": "Staff",
  "/superadmin/seo": "SEO",
  "/superadmin/domain": "Domain",
  "/superadmin/settings": "Settings",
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

export default function SuperAdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [profileOpen, setProfileOpen] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const headerTitle = getHeaderTitle(pathname);

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/login");
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <SidebarTrigger className="-ml-1 md:hidden" />
        <h1 className="text-lg font-semibold text-primary-6 sm:text-xl">
          {headerTitle}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <Button size="icon-sm" variant="ghost" aria-label="Notifications">
          <Bell className="size-4" />
        </Button>

        {/* Dropdown Start */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 border border-border px-2 py-1 sm:px-3 cursor-pointer rounded-sm">
              <Avatar size="sm">
                <AvatarFallback className="bg-primary-6 text-white font-semibold">
                  P
                </AvatarFallback>
              </Avatar>

              <div className="hidden sm:block">
                <p className="text-sm font-medium leading-tight">
                  Parvesh Chaudhary
                </p>
                <p className="text-xs text-muted-foreground leading-tight">
                  Super Admin
                </p>
              </div>
            </div>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-48 rounded-sm mt-0.5">
            <DropdownMenuItem
              className="flex items-center gap-2 cursor-pointer"
              onSelect={() => setProfileOpen(true)}
            >
              <User className="w-4 h-4" />
              Profile
            </DropdownMenuItem>

            {/* <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
              <Settings className="w-4 h-4" />
              Settings
            </DropdownMenuItem> */}

            <DropdownMenuItem
              className="flex items-center gap-2 cursor-pointer"
              onSelect={() => setForgotPasswordOpen(true)}
            >
              <Lock className="w-4 h-4" />
              Password
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem variant="destructive" onSelect={handleLogout}>
              <LogOut className="size-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ProfileSettingModal open={profileOpen} setOpen={setProfileOpen} />
        <ForgotPasswordModal
          open={forgotPasswordOpen}
          setOpen={setForgotPasswordOpen}
        />
      </div>
    </header>
  );
}
