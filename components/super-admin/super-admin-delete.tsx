"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface ConfirmDeleteDialogProps {
  open: boolean
  itemName: string
  onClose: () => void
  onConfirm: () => void
}

export function ConfirmDeleteDialog({
  open,
  itemName,
  onClose,
  onConfirm,
}: ConfirmDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent overlayClassName="backdrop-blur-none" className="sm:max-w-md rounded-sm p-0 gap-0 bg-[#FDFDFD] overflow-hidden [&>button:last-child]:hidden">

        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-3">
          <DialogTitle className="text-[18px] font-semibold text-[#101828]">
            Confirm Delete
          </DialogTitle>

          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 cursor-pointer text-[#101828] hover:text-[#101828]"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        {/* Body */}
        <div className="px-6 pb-6 pt-1">
          <p className="text-sm text-[#414651] cursor-pointer">
            Are you sure to delete{" "}
            <span className="font-medium text-[#414651]">
              {itemName || "____"}
            </span>
            ?
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 pb-5">
          <Button
            variant="outline"
            className="h-9 cursor-pointer px-5 text-sm rounded-sm font-medium border-gray-300 text-gray-700 hover:bg-gray-50"
            onClick={onClose}
          >
            No, Cancel
          </Button>

          <Button
            className="h-9 px-5 text-sm cursor-pointer rounded-sm font-medium bg-red-600 hover:bg-red-700 text-white"
            onClick={() => {
              onConfirm()
              onClose()
            }}
          >
            Yes, Delete it
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
