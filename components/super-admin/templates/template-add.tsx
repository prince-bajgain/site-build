"use client"

import { useRef, useState } from "react"
import { X, ImageIcon, Upload } from "lucide-react"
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

interface Template {
  id: string
  name: string
  version: string
  lastUpdated: string
  usedBy: number
  visible: boolean
  thumbnail: string
  description?: string
}

interface AddTemplateDialogProps {
  open: boolean
  onClose: () => void
  onAdd: (template: Template) => void
}

export function AddTemplateDialog({ open, onClose, onAdd }: AddTemplateDialogProps) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [version, setVersion] = useState("")
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const reset = () => {
    setName("")
    setDescription("")
    setVersion("")
    setPreviewImage(null)
    setIsDragging(false)
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const handleFile = (file: File) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => setPreviewImage(e.target?.result as string)
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleSubmit = () => {
    if (!name.trim()) return
    const newTemplate: Template = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      version: version.trim() || "1.0.0",
      lastUpdated: new Date().toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      usedBy: 0,
      visible: true,
      thumbnail: previewImage ?? "",
    }
    onAdd(newTemplate)
    reset()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[520px] h-[90vh] flex flex-col p-0 gap-0 rounded-sm overflow-hidden [&>button:last-child]:hidden">

        {/* ── Header ── */}
        <DialogHeader className="flex flex-row items-center justify-between px-6 pt-5 pb-4 border-b border-gray-100">
          <DialogTitle className="text-[17px] font-bold text-gray-900">
            Add New Template
          </DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-gray-400 hover:text-gray-700 -mr-1"
            onClick={handleClose}
          >
            <X className="size-4" />
          </Button>
        </DialogHeader>

        {/* ── Body ── */}
       <div className="flex-1 no-scrollbar overflow-y-auto px-6 py-5 space-y-4 pr-2">

          {/* Template Name */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Template Name
            </Label>
            <Input
              placeholder="Enter template name"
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
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-[72px] resize-none text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Version */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Version
            </Label>
            <Input
              placeholder="Enter template version"
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Preview Image upload */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Preview Image
            </Label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleFile(file)
              }}
            />

            {previewImage ? (
              /* ── Uploaded preview ── */
              <div className="relative rounded-sm overflow-hidden border border-gray-200 aspect-video">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setPreviewImage(null)}
                  className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              /* ── Drop zone ── */
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed transition-colors cursor-pointer py-8
                  ${isDragging
                    ? "border-blue-400 bg-blue-50/60"
                    : "border-gray-200 bg-gray-50/50 hover:border-gray-300 hover:bg-gray-50"
                  }`}
              >
                <div className="flex size-10 items-center justify-center rounded-sm bg-gray-100">
                  <ImageIcon className="size-5 text-gray-400" />
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 font-medium">
                    Click or drag and drop to upload a file
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    PNG, JPEG (Max 5 MB)
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <Button
            variant="outline"
            className="h-10 px-6 text-sm font-medium border-gray-200 text-gray-700 hover:bg-gray-50"
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button
            className="h-10 px-6 text-sm font-semibold bg-secondary-4 hover:bg-secondary-5"
            onClick={handleSubmit}
            disabled={!name.trim()}
          >
            Add Template
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
