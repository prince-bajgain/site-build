"use client";

import { useState } from "react";
import { Eye, EyeOff, CheckCircle2, Circle } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useRouter } from "next/navigation";
import apiClient from "@/services/axios-api-client";
import { toast } from "sonner";

interface Props {
  open: boolean;
  setOpen: (val: boolean) => void;
}

export function CreatePasswordModal({ open, setOpen }: Props) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const hasLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasSymbolAndNumber =
    /[!@#$%^&*(),.?":{}|<>]/.test(password) && /\d/.test(password);

  // 🔥 REAL API CALL
  const handleCreate = async () => {
    if (!(hasLength && hasUppercase && hasSymbolAndNumber)) return;

    try {
      setLoading(true);

      await apiClient.post("/api/v1/user/set-password/", {
        password,
      });

      toast.success("Password created successfully!");

      setOpen(false);
      router.push("/superadmin/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Failed to create password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="sm:max-w-[480px] p-6 sm:p-8 gap-0"
        onInteractOutside={(e) => e.preventDefault()}
      >
        <DialogHeader className="mb-6">
          <DialogTitle className="text-xl sm:text-2xl font-bold text-gray-900">
            Create Password
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">

          {/* Password Field */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 pl-4 pr-10 text-sm text-gray-900 border-gray-200"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? (
                  <EyeOff className="size-5" />
                ) : (
                  <Eye className="size-5" />
                )}
              </button>
            </div>
          </div>

          {/* Rules */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-700">
              Password must have
            </h4>

            <div className="space-y-2.5">

              <div className="flex items-center gap-2">
                {hasLength ? (
                  <CheckCircle2 className="size-4 text-emerald-500" />
                ) : (
                  <Circle className="size-4 text-gray-300" />
                )}
                <span className="text-sm text-gray-600">
                  At least 8 characters
                </span>
              </div>

              <div className="flex items-center gap-2">
                {hasUppercase ? (
                  <CheckCircle2 className="size-4 text-emerald-500" />
                ) : (
                  <Circle className="size-4 text-gray-300" />
                )}
                <span className="text-sm text-gray-600">
                  At least 1 uppercase letter
                </span>
              </div>

              <div className="flex items-center gap-2">
                {hasSymbolAndNumber ? (
                  <CheckCircle2 className="size-4 text-emerald-500" />
                ) : (
                  <Circle className="size-4 text-gray-300" />
                )}
                <span className="text-sm text-gray-600">
                  Unique symbol and number
                </span>
              </div>
            </div>
          </div>

          {/* Button */}
          <div className="pt-2">
            <Button
              onClick={handleCreate}
              disabled={
                !(hasLength && hasUppercase && hasSymbolAndNumber) ||
                loading
              }
              className="w-full h-11 bg-[#18349B] hover:bg-[#122a7a] text-white"
            >
              {loading ? "Creating..." : "Create Password"}
            </Button>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}