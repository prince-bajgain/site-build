"use client"

import { useState } from "react"
import { X, Plus, GripVertical } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Plan } from "@/schema/super-admin/plan.schema"

interface AddPlanDialogProps {
  open: boolean
  onClose: () => void
  onAdd: (plan: Plan) => void
}

export function AddPlanDialog({ open, onClose, onAdd }: AddPlanDialogProps) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [yearlyPrice, setYearlyPrice] = useState("")
  const [features, setFeatures] = useState<string[]>([""])

  const reset = () => {
    setName("")
    setDescription("")
    setYearlyPrice("")
    setFeatures([""])
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const addFeature = () => setFeatures((prev) => [...prev, ""])

  const updateFeature = (index: number, value: string) => {
    setFeatures((prev) => prev.map((f, i) => (i === index ? value : f)))
  }

  const removeFeature = (index: number) => {
    setFeatures((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = () => {
    if (!name.trim()) return
    const newPlan: Plan = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      features: features.filter((f) => f.trim() !== ""),
      yearlyPrice: Number(yearlyPrice) || 0,
      clients: 0,
      visibleOnSite: true,
    }
    onAdd(newPlan)
    reset()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[440px] h-[570px] p-0 gap-0 rounded-sm overflow-hidden [&>button:last-child]:hidden">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Add New Plan
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-gray-600 hover:text-gray-700 -mr-1"
            onClick={handleClose}
          >
            <X className="size-4" />
          </Button>
        </DialogHeader>

        {/* Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar px-6 py-5 space-y-4 pr-2">

          {/* Plan Name */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">Plan Name</Label>
            <Input
              placeholder="Enter plan name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">Description</Label>
            <Textarea
              placeholder="Provide a brief description of plan"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[72px] resize-none text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Yearly Price */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">Yearly Price</Label>
            <Input
              placeholder="NPR"
              type="number"
              value={yearlyPrice}
              onChange={(e) => setYearlyPrice(e.target.value)}
              className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Plan Features */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Plan Features</Label>

            {/* Feature rows */}
            <div className="space-y-2">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-sm border border-gray-200 bg-white px-3 py-2"
                >
                  <GripVertical className="size-4 shrink-0 text-gray-300 cursor-grab" />
                  <Input
                    placeholder="Placeholder"
                    value={feature}
                    onChange={(e) => updateFeature(index, e.target.value)}
                    className="h-auto border-none p-0 text-sm shadow-none focus-visible:ring-0 placeholder:text-gray-400"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-5 shrink-0 text-gray-400 hover:text-gray-700"
                    onClick={() => removeFeature(index)}
                  >
                    <X className="size-3.5" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Add New Feature dashed button */}
            <button
              type="button"
              onClick={addFeature}
              className="w-full flex items-center justify-center gap-2 rounded-sm border border-dashed border-gray-300 py-2.5 text-sm font-medium text-blue-600 hover:border-blue-400 hover:bg-blue-50/50 transition-colors"
            >
              <Plus className="size-4" />
              Add New Feature
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <Button
            variant="outline"
            className="h-10 px-6 text-sm font-medium border-gray-200 text-gray-700 hover:bg-gray-50"
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!name.trim()}
          >
            Add Plan
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
