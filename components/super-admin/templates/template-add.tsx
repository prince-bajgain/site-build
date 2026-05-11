"use client";

import { useRef, useState } from "react";
import { X, ImageIcon } from "lucide-react";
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
import { showAppToast } from "@/components/common/toaster";
import Image from "next/image";

interface AddTemplateDialogProps {
  open: boolean;
  onClose: () => void;
  onAdd: (template: Template) => void;
}

type FieldErrors = {
  name?: string;
  content?: string;
  version?: string;
  file?: string;
  unique_identifier?: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-xs text-red-500 mt-1">{message}</p>;
}

export function AddTemplateDialog({
  open,
  onClose,
}: AddTemplateDialogProps) {
  const { mutate, isPending } = useCreateTemplate();

  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [version, setVersion] = useState("");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [uniqueIdentifier, setUniqueIdentifier] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const reset = () => {
    setName("");
    setContent("");
    setVersion("");
    setPreviewImage(null);
    setFile(null);
    setIsDragging(false);
    setErrors({});
    setUniqueIdentifier("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const clearFieldError = (field: keyof FieldErrors) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleFile = (f: File) => {
    if (!f) return;
    setFile(f);
    clearFieldError("file");
    const reader = new FileReader();
    reader.onload = (e) => setPreviewImage(e.target?.result as string);
    reader.readAsDataURL(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  };

  const validate = (): boolean => {
    const newErrors: FieldErrors = {};

    if (!name.trim()) newErrors.name = "Template name is required.";
    else if (name.trim().length < 3)
      newErrors.name = "Template name must be at least 3 characters.";

    if (!content.trim()) newErrors.content = "Description is required.";

    if (!version.trim()) newErrors.version = "Version is required.";
    else if (isNaN(Number(version)))
      newErrors.version = "Version must be a number.";
    
    if (!uniqueIdentifier.trim()) newErrors.unique_identifier = "Unique Identifier is required.";
    else if (uniqueIdentifier.trim().length < 3)
      newErrors.unique_identifier = "Unique Identifier must be at least 3 characters.";

    if (!file) {
      newErrors.file = "Template image is required.";
    } else {
      const allowedTypes = ["image/png", "image/jpeg"];
      if (!allowedTypes.includes(file.type))
        newErrors.file = "Only PNG or JPEG images are allowed.";
      else if (file.size > 5 * 1024 * 1024)
        newErrors.file = "Image size must be less than 5MB.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    mutate(
      {
        name: name.trim(),
        content: content.trim(),
        image: file!,
        is_active: true,
        version: version.trim() || "1",
        unique_identifier: uniqueIdentifier.trim(),
      },
      {
        onSuccess: () => {
          showAppToast({
            title: "Template Created",
            subtitle: "Template created successfully!",
          });
          reset();
          onClose();
        },
        onError: (err: any) => {
          const data = err?.response?.data;

          if (data && typeof data === "object") {
            const serverErrors: FieldErrors = {};

            if (data.name) serverErrors.name = "Template name already exists.";
            if (data.version) serverErrors.version = "Version is invalid.";
            if (data.image || data.file) serverErrors.file = "Image upload failed. Try a different file.";
            if (data.unique_identifier) serverErrors.unique_identifier = "Unique Identifier already exists.";

            if (Object.keys(serverErrors).length > 0) {
              setErrors((prev) => ({ ...prev, ...serverErrors }));
            } else {
              showAppToast({
                title: "Error",
                subtitle: err?.message || "Something went wrong.",
              });
            }
          } else {
            showAppToast({
              title: "Error",
              subtitle: err?.message || "Something went wrong.",
            });
          }
        },
      }
    );
  };

  const inputClass = (field: keyof FieldErrors) =>
    `h-10 text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500${errors[field] ? " border-red-400 focus-visible:ring-red-300" : ""}`;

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
              value={name}
              onChange={(e) => { setName(e.target.value); clearFieldError("name"); }}
              className={inputClass("name")}
            />
            <FieldError message={errors.name} />
          </div>

          {/* Unique Identifier */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Unique Identifier <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter Unique Identifier"
              value={uniqueIdentifier}
              onChange={(e) => { setUniqueIdentifier(e.target.value); clearFieldError("unique_identifier"); }}
              className={inputClass("unique_identifier")}
            />
            <FieldError message={errors.unique_identifier} />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Description <span className="text-red-500">*</span>
            </Label>
            <Textarea
              placeholder="Enter Description"
              value={content}
              onChange={(e) => { setContent(e.target.value); clearFieldError("content"); }}
              className={`min-h-[72px] resize-none text-sm border-gray-200 focus-visible:ring-1 focus-visible:ring-blue-500${errors.content ? " border-red-400 focus-visible:ring-red-300" : ""}`}
            />
            <FieldError message={errors.content} />
          </div>

          {/* Version */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Version <span className="text-red-500">*</span>
            </Label>
            <Input
              placeholder="Enter template version"
              value={version}
              onChange={(e) => { setVersion(e.target.value); clearFieldError("version"); }}
              className={inputClass("version")}
            />
            <FieldError message={errors.version} />
          </div>

          {/* Image Upload */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-gray-700">
              Preview Image <span className="text-red-500">*</span>
            </Label>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />

            {previewImage ? (
              <div className="relative rounded-sm overflow-hidden border border-gray-200 aspect-video">
                <Image
                  src={previewImage}
                  alt="Preview"
                  fill
                  className="object-contain"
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
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center gap-2 rounded-sm border-2 border-dashed py-8 cursor-pointer transition-colors
                  ${isDragging
                    ? "border-blue-400 bg-blue-50"
                    : errors.file
                      ? "border-red-400 bg-red-50/30"
                      : "border-gray-200 bg-gray-50 hover:border-gray-300"
                  }`}
              >
                <div className={`flex size-10 items-center justify-center rounded-sm ${errors.file ? "bg-red-50" : "bg-gray-100"}`}>
                  <ImageIcon className={`size-5 ${errors.file ? "text-red-400" : "text-gray-400"}`} />
                </div>
                <p className="text-sm text-gray-600 font-medium">
                  Click or drag to upload
                </p>
                <p className="text-xs text-gray-400">PNG, JPEG (Max 5MB)</p>
              </div>
            )}

            <FieldError message={errors.file} />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100">
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isPending}
            className="cursor-pointer bg-primary-6 text-white hover:bg-primary-7"
          >
            {isPending ? "Creating..." : "Add Template"}
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  );
}