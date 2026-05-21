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

import { persistor } from "@/store/store";
import { useMyProfile } from "@/hooks/super-admin/profile";

export default function SuperAdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [profileOpen, setProfileOpen] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);

  const { data: profile } = useMyProfile();

  const user = profile?.data?.user;


  const initials = user?.full_name
    ? user.full_name
      .split(" ")
      .map((n) => n[0])
      .join("")
    : user?.full_name;

  const userFullName = user?.full_name || user?.username;
  const userType = user?.user_type;

  const handleLogout = () => {
    dispatch(logout());
    persistor.flush();
    persistor.purge();
    router.replace("/login");
  };

  const headerTitle =
    pathname === "/superadmin/dashboard"
      ? "Dashboard"
      : pathname.split("/").pop()?.replace("-", " ") || "Dashboard";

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

        {/* Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex items-center gap-2 border border-border px-2 py-1 sm:px-3 cursor-pointer rounded-sm">
              <Avatar size="sm">
                <AvatarFallback className="bg-primary-6 text-white font-semibold uppercase">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="hidden sm:block">
                <p className="text-sm font-medium leading-tight">
                  {userFullName}
                </p>
                <p className="text-xs text-muted-foreground leading-tight">
                  {userType}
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

            <DropdownMenuItem
              className="flex items-center gap-2 cursor-pointer"
              onSelect={() => setForgotPasswordOpen(true)}
            >
              <Lock className="w-4 h-4" />
              Password
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              className="flex items-center gap-2 cursor-pointer"
              variant="destructive"
              onSelect={handleLogout}
            >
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