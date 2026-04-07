"use client"

import { useEffect, useState } from "react"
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

interface EditPlanDialogProps {
  open: boolean
  plan: Plan | null
  onClose: () => void
  onSave: (updated: Plan) => void
}

export function EditPlanDialog({ open, plan, onClose, onSave }: EditPlanDialogProps) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [yearlyPrice, setYearlyPrice] = useState("")
  const [features, setFeatures] = useState<string[]>([])

  // Populate fields when plan changes
  useEffect(() => {
    if (plan) {
      setName(plan.name)
      setDescription(plan.description || "")
      setYearlyPrice(String(plan.yearlyPrice))
      setFeatures(plan.features.length > 0 ? [...plan.features] : [""])
    }
  }, [plan])

  const handleDiscard = () => {
    setName("")
    setDescription("")
    setYearlyPrice("")
    setFeatures([])
    onClose()
  }

  const handleSave = () => {
    if (!plan || !name.trim()) return
    onSave({
      ...plan,
      name: name.trim(),
      description: description.trim(),
      yearlyPrice: Number(yearlyPrice) || 0,
      features: features.filter((f) => f.trim() !== ""),
    })
    onClose()
  }

  const addFeature = () => setFeatures((prev) => [...prev, ""])

  const updateFeature = (index: number, value: string) =>
    setFeatures((prev) => prev.map((f, i) => (i === index ? value : f)))

  const removeFeature = (index: number) =>
    setFeatures((prev) => prev.filter((_, i) => i !== index))

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[460px] p-0 gap-0 rounded-none overflow-hidden [&>button:last-child]:hidden">
        {/* Header */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Edit Plan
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

        {/* Body */}
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">

          {/* Plan Name */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">Plan Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Description
            </Label>
            <Textarea
              placeholder="Provide a brief description of plan"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[64px] resize-none text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Yearly Price */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">Yearly Price</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 pointer-events-none">
                NPR
              </span>
              <Input
                type="number"
                value={yearlyPrice}
                onChange={(e) => setYearlyPrice(e.target.value)}
                className="h-10 pl-12 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
              />
            </div>
          </div>

          {/* Plan Features */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Plan Features</Label>
            <div className="space-y-2">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2.5"
                >
                  <GripVertical className="size-4 shrink-0 text-gray-300 cursor-grab" />
                  <Input
                    placeholder="Feature name"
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

            {/* Add New Feature */}
            <button
              type="button"
              onClick={addFeature}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-gray-300 py-2.5 text-sm font-medium text-blue-600 hover:border-blue-400 hover:bg-blue-50/50 transition-colors"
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
            className="h-10 px-6 text-sm font-medium border-gray-200 text-[#101828]"
            onClick={handleDiscard}
          >
            Discard Changes
          </Button>
          <Button
            onClick={handleSave}
            disabled={!name.trim()}
          >
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}