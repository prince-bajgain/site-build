"use client";

import { useState } from "react";
import { toast } from "sonner";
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

interface Props {
  open: boolean;
  setOpen: (val: boolean) => void;
}

export function InviteStaffModal({ open, setOpen }: Props) {
  const [form, setForm] = useState({
    email: "",
    role: "",
    password: "",
  });

  const queryClient = useQueryClient();
  const { mutate, isPending } = useCreateStaff();

  const handleSubmit = () => {
    if (!form.email || !form.role || !form.password) {
      toast.error("Please fill all fields");
      return;
    }

    mutate(
      {
        email: form.email.trim(),
        role: form.role,
        full_name: form.email.split("@")[0],
        password: form.password,
      },
      {
        onSuccess: async () => {
          toast.success("Staff created successfully!");

          // Ensure the refetch completes before closing modal
          await queryClient.refetchQueries({ queryKey: ["staff"] });

          setForm({ email: "", role: "", password: "" });
          setOpen(false);
        },

        onError: (err: any) => {
          toast.error(err?.message || "Failed to create staff");
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="h-11 text-sm"
            />
          </div>

          {/* Role */}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#344054]">
              Role
            </label>

            <Select
              value={form.role}
              onValueChange={(val) =>
                setForm({ ...form, role: val })
              }
            >
              <SelectTrigger className="h-11 text-sm">
                <SelectValue placeholder="Select Role" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="owner">owner</SelectItem>
                <SelectItem value="manager">manager</SelectItem>
                <SelectItem value="receptionist">receptionist</SelectItem>
                <SelectItem value="accountant">accountant</SelectItem>
              </SelectContent>
            </Select>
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
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="h-11 text-sm"
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              className="cursor-pointer"
              onClick={() => setOpen(false)}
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