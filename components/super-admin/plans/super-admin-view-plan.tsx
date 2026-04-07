"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Plan } from "@/schema/super-admin/plan.schema"

interface ViewPlanDialogProps {
  open: boolean
  plan: Plan | null
  onClose: () => void
}

export function ViewPlanDialog({ open, plan, onClose }: ViewPlanDialogProps) {
  if (!plan) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[460px] p-0 gap-0 rounded-none overflow-hidden [&>button:last-child]:hidden">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Plan Details
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-gray-400 hover:text-gray-700 -mr-1"
            onClick={onClose}
          >
            <X className="size-5" />
          </Button>
        </DialogHeader>

        {/* Body — read-only */}
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">

          {/* Plan Name */}
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-gray-700">Plan Name</p>
            <div className="h-10 flex items-center px-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-800">
              {plan.name}
            </div>
          </div>

          {/* Description */}
          {plan.description && (
            <div className="space-y-1.5">
              <p className="text-sm font-medium text-gray-700">For small hotels</p>
              <div className="min-h-[64px] flex items-start px-3 py-2.5 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-800">
                {plan.description}
              </div>
            </div>
          )}

          {/* Yearly Price */}
          <div className="space-y-1.5">
            <p className="text-sm font-medium text-gray-700">Yearly Price</p>
            <div className="h-10 flex items-center px-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-800">
              <span className="text-gray-500 mr-2">NPR</span>
              {Number(plan.yearlyPrice).toLocaleString()}
            </div>
          </div>

          {/* Plan Features */}
          {(plan.features?.length ?? 0) > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Plan Features</p>
              <div className="space-y-2">
                {plan.features.map((feature, index) => (
                  <div
                    key={index}
                    className="h-10 flex items-center px-3 rounded-lg border border-gray-200 bg-gray-50 text-sm text-gray-800"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}