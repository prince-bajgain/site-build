"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useCreateStaff } from "@/hooks/super-admin/staff";
import { showAppToast } from "@/components/common/toaster";

interface Props {
  open: boolean;
  setOpen: (val: boolean) => void;
}

type FieldErrors = {
  email?: string;
  role?: string;
  password?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1">{message}</p>;
}

export function InviteStaffModal({ open, setOpen }: Props) {
  const [form, setForm] = useState({ email: "", role: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>({});

  const queryClient = useQueryClient();
  const { mutate, isPending } = useCreateStaff();

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: FieldErrors = {};

    if (!form.email.trim()) newErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address.";

    if (!form.role) newErrors.role = "Please select a role.";

    if (!form.password) newErrors.password = "Password is required.";
    else if (form.password.length < 8)
      newErrors.password = "Password must be at least 8 characters.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    mutate(
      {
        email: form.email.trim(),
        role: form.role,
        full_name: form.email.split("@")[0],
        password: form.password,
      },
      {
        onSuccess: async () => {
          showAppToast({
            title: "Staff Created",
            subtitle: "Staff created successfully!",
          });
          await queryClient.refetchQueries({ queryKey: ["staff"] });
          setForm({ email: "", role: "", password: "" });
          setErrors({});
          setOpen(false);
        },
        onError: (err: any) => {
          const data = err?.response?.data;

          if (data && typeof data === "object") {
            const serverErrors: FieldErrors = {};

            if (data.email) serverErrors.email = "Email is already registered.";
            if (data.password) serverErrors.password = "Password must be at least 8 characters.";
            if (data.role) serverErrors.role = "Selected role is invalid.";

            if (Object.keys(serverErrors).length > 0) {
              setErrors((prev) => ({ ...prev, ...serverErrors }));
            } else {
              showAppToast({
                title: "Error",
                subtitle: err?.message || "Failed to create staff.",
              });
            }
          } else {
            showAppToast({
              title: "Error",
              subtitle: err?.message || "Failed to create staff.",
            });
          }
        },
      }
    );
  };

  const inputClass = (field: keyof FieldErrors) =>
    `h-11 text-sm${errors[field] ? " border-red-400 focus-visible:ring-red-300" : ""}`;

  return (
    <Dialog open={open} onOpenChange={(val) => { setOpen(val); if (!val) setErrors({}); }}>
      <DialogContent className="sm:max-w-[520px] p-6 gap-0">

        {/* Header */}
        <DialogHeader className="mb-5">
          <DialogTitle className="text-lg font-semibold text-[#101828]">
            Invite New Staff
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
        <div className="space-y-4">

          {/* Email */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Email Address
            </label>
            <Input
              type="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                clearFieldError("email");
              }}
              className={inputClass("email")}
            />
            <FieldError message={errors.email} />
          </div>

          {/* Role */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Role
            </label>
            <Select
              value={form.role}
              onValueChange={(val) => {
                setForm({ ...form, role: val });
                clearFieldError("role");
              }}
            >
              <SelectTrigger className={`h-11 text-sm${errors.role ? " border-red-400 focus-visible:ring-red-300" : ""}`}>
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="owner">owner</SelectItem>
                <SelectItem value="manager">manager</SelectItem>
                <SelectItem value="receptionist">receptionist</SelectItem>
                <SelectItem value="accountant">accountant</SelectItem>
              </SelectContent>
            </Select>
            <FieldError message={errors.role} />
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Password
            </label>
            <Input
              type="password"
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => {
                setForm({ ...form, password: e.target.value });
                clearFieldError("password");
              }}
              className={inputClass("password")}
            />
            <FieldError message={errors.password} />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              className="cursor-pointer"
              onClick={() => { setOpen(false); setErrors({}); }}
            >
              Cancel
            </Button>
            <Button
              className="cursor-pointer bg-primary-6 text-white hover:bg-primary-6/90"
              onClick={handleSubmit}
              disabled={isPending}
            >
              {isPending ? "Creating..." : "Create Staff"}
            </Button>
          </div>

        </div>
      </DialogContent>
    </Dialog>
  );
}