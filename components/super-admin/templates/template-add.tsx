"use client";

import { useRef, useState } from "react";
import { X, ImageIcon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useCreateTemplate } from "@/hooks/super-admin/template";
import { Template } from "@/schema/super-admin/template.schema";
import { toast } from "sonner";


interface AddTemplateDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (template: Template) => void;
}

export function AddTemplateDialog({
  open,
  onClose,
  onAdd,
}: AddTemplateDialogProps) {
  const { mutate, isPending } = useCreateTemplate();

  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [version, setVersion] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setName("");
    setContent("");
    setVersion("");
    setPreviewImage(null);
    setFile(null);
    setIsDragging(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFile = (file: File) => {
    if (!file) return;

    setFile(file);

    const reader = new FileReader();
    reader.onload = (e) => setPreviewImage(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };
  const handleSubmit = () => {
    const errors: string[] = [];

    // Name validation
    if (!name.trim()) {
      errors.push("Template name is required.");
    } else if (name.trim().length < 3) {
      errors.push("Template name must be at least 3 characters.");
    }

    // Description validation
    if (!content.trim()) {
      errors.push("Description is required.");
    }

    // Version validation
    if (version && isNaN(Number(version))) {
      errors.push("Version must be a number.");
    }

    // ✅ Image required validation
    if (!file) {
      errors.push("Template image is required.");
    } else {
      const allowedTypes = ["image/png", "image/jpeg"];
      if (!allowedTypes.includes(file.type)) {
        errors.push("Only PNG or JPEG images are allowed.");
      }

      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        errors.push("Image size must be less than 5MB.");
      }
    }

    // Show errors if any
    if (errors.length > 0) {
      toast.error(errors.join(" "));
      return;
    }

    // API call
    mutate(
      {
        name: name.trim(),
        content: content.trim(),
        image: file!,
        is_active: true,
        version: version.trim() || "1",
      },
      {
        onSuccess: () => {
          toast.success("Template created successfully!");
          reset();
          onClose();
        },
        onError: (err: any) => {
          toast.error(err?.message || "Something went wrong.");
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[520px] h-[90vh] flex flex-col p-0 gap-0 rounded-sm overflow-hidden [&>button:last-child]:hidden">
        {/* Header */}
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

        {/* Body */}
        <div className="flex-1 no-scrollbar overflow-y-auto px-6 py-5 space-y-4 pr-2">
          {/* Template Name */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Template Name <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter template name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Content */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              placeholder="Enter Description"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[72px] resize-none text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Version */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Version <span className="text-red-500">*</span>
            </Label> 
            <Input
              placeholder="Enter template version"
              required
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              className="h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500"
            />
          </div>

          {/* Image Upload */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Preview Image <span className="text-red-500">*</span>
            </Label>

            <input
              ref={fileInputRef}
              required
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />

            {previewImage ? (
              <div className="relative rounded-sm overflow-hidden border border-gray-200 aspect-video">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => {
                    setPreviewImage(null);
                    setFile(null);
                  }}
                  className="absolute top-2 right-2 flex size-6 items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed py-8 cursor-pointer
                  ${isDragging
                    ? "border-blue-400 bg-blue-50"
                    : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
              >
                <div className="flex size-10 items-center justify-center rounded-sm bg-gray-100">
                  <ImageIcon className="size-5 text-gray-400" />
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  Click or drag to upload
                </p>
                <p className="text-xs text-gray-400">
                  PNG, JPEG (Max 5MB)
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!name.trim() || isPending}
            className="cursor-pointer bg-primary-6 text-white hover:bg-primary-7">
            {isPending ? "Creating..." : "Add Template"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}