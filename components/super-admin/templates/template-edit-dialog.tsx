"use client"

import { useState, useEffect, useRef } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Template } from "@/schema/super-admin/template.schema"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { ImageIcon, X } from "lucide-react"

interface TemplateEditDialogProps {
  template: Template | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (updatedTemplate: Template) => void
}

export function TemplateEditDialog({
  template,
  open,
  onOpenChange,
  onSave,
}: TemplateEditDialogProps) {
  const [formData, setFormData] = useState<Template | null>(template)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setFormData(template)
    setPreviewImage(template?.thumbnail || null)
  }, [template])

  if (!template || !formData) return null

  const handleFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = e.target?.result as string
      setPreviewImage(img)
      setFormData({ ...formData, thumbnail: img })
    }
    reader.readAsDataURL(file)
  }

  const handleSave = () => {
    onSave({ ...formData, thumbnail: previewImage || "" })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      
      {/* Scrollable Dialog */}
      <DialogContent className="sm:max-w-[520px] rounded-none h-[80vh] flex flex-col p-0 gap-0 overflow-hidden">

        {/* Header */}
        <DialogHeader className="px-6 pt-5 pb-4 border-l ">
          <DialogTitle className="text-[#101828] text-xl font-semibold">Edit Template</DialogTitle>
        </DialogHeader>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 pr-2">

          {/* Name */}
          <div className="space-y-2">
            <Label>Template Name</Label>
            <Input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Enter description"
            />
          </div>

          {/* Version */}
          <div className="space-y-2">
            <Label>Version</Label>
            <Input
              value={formData.version}
              onChange={(e) =>
                setFormData({ ...formData, version: e.target.value })
              }
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label>Preview Image</Label>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/png,image/jpeg"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleFile(file)
              }}
            />

            {previewImage ? (
              <div className="relative border rounded-l overflow-hidden aspect-video">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewImage}
                  className="w-full h-full object-cover"
                  alt="Preview"
                />
                <button
                  onClick={() => {
                    setPreviewImage(null)
                    setFormData({ ...formData, thumbnail: "" })
                  }}
                  className="absolute top-1 right-1 bg-white text-[#000000] p-1"
                >
                  <X className="size-5" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg py-6 cursor-pointer hover:bg-gray-50"
              >
                <ImageIcon className="size-6 text-gray-400" />
                <p className="text-sm text-gray-500">
                  Click to upload image
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="px-6 py-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}