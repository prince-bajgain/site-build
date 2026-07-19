"use client";

import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Broker } from "@/schema/broker/broker.schema";

interface ViewBrokerDialogProps {
  open: boolean;
  broker: Broker | null;
  onClose: () => void;
}

function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "—";

  try {
    return new Date(dateString).toLocaleDateString();
  } catch {
    return "—";
  }
}

export function ViewBrokerDialog({
  open,
  onClose,
  broker,
}: ViewBrokerDialogProps) {
  const fields = [
    {
      label: "Broker ID",
      value: `#${broker?.id ?? "—"}`,
    },
    {
      label: "Username",
      value: broker?.username ?? "—",
    },
    {
      label: "Client ID",
      value: broker?.client ? `#${broker.client}` : "—",
    },
    {
      label: "Status",
      value: broker?.is_active ? "Active" : "Inactive",
    },
    {
      label: "Joined",
      value: formatDate(broker?.date_joined),
    },
    {
      label: "Last Login",
      value: formatDate(broker?.last_login),
    },
    {
      label: "Created At",
      value: formatDate(broker?.created_at),
    },
    {
      label: "Updated At",
      value: formatDate(broker?.updated_at),
    },
    {
      label: "User Type",
      value: broker?.user_type ?? "—",
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] p-0 gap-0 rounded-sm overflow-hidden shadow-xl [&>button:last-child]:hidden">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-5 py-3 border-b border-gray-100">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Broker Details
          </DialogTitle>

          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="size-8 border-0 shadow-none hover:bg-gray-100 cursor-pointer"
          >
            <X className="size-5" />
          </Button>
        </DialogHeader>

        {/* Body */}
        <div className="px-5 py-5 space-y-5">
          {/* Profile */}
          <div className="rounded-sm border border-gray-100 bg-gray-50">
            <div className="px-4 pt-4">
              <p className="text-base font-semibold text-gray-900">
                {broker?.full_name ?? "—"}
              </p>

              <p className="mt-1 text-sm text-gray-500">
                {broker?.phone ?? "—"}

                {broker?.email && (
                  <>
                    <span className="mx-2">•</span>
                    {broker.email}
                  </>
                )}
              </p>

              <p className="mt-2 text-sm text-gray-600">
                {broker?.address ?? "—"}
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-3 gap-5 p-4">
              {fields.map(({ label, value }) => (
                <div key={label}>
                  <p className="mb-1 text-[11px] font-medium uppercase tracking-wide text-gray-400">
                    {label}
                  </p>

                  <p className="text-sm font-semibold text-gray-900">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Banner */}
          <div className="flex items-center justify-between rounded-sm bg-primary-6 px-4 py-3 shadow-md">
            <span className="text-sm font-medium text-white">
              Assigned Client
            </span>

            <span className="text-base font-semibold text-white">
              #{broker?.client ?? "—"}
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}