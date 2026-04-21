"use client";

import { useState, useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Template } from "@/schema/super-admin/template.schema";
import { Textarea } from "@/components/ui/textarea";
import { ImageIcon, X } from "lucide-react";
import { toast } from "sonner";
import { useUpdateTemplate, useGetTemplates } from "@/hooks/super-admin/template";

interface TemplateEditDialogProps {
  template: Template | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (updatedTemplate: Template) => void;
}

export function TemplateEditDialog({
  template,
  open,
  onOpenChange,
  onSave,
}: TemplateEditDialogProps) {
  const { mutate, isPending } = useUpdateTemplate();

  const [formData, setFormData] = useState<Template | null>(template);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFormData(template);
    setPreviewImage(template?.image || null);
    setFile(null);
  }, [template]);

  if (!template || !formData) return null;

  // ---------- FILE HANDLER ----------
  const handleFile = (file: File) => {
    setFile(file);

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  // ---------- SAVE (API CALL) ----------
  const handleSave = () => {
    if (!template.slug) {
      toast.error("Template slug is missing!");
      return;
    }

    mutate(
      {
        slug: template.slug,
        data: {
          name: formData.name,
          content: formData.content || undefined,
          version: formData.version || undefined,
          image: file || undefined,
        },
      },
      {
        onSuccess: (res) => {
          toast.success("Template updated successfully!");

          onSave({
            ...template,
            ...res,
          });

          onOpenChange(false);
        },
        onError: (err: any) => {
          toast.error(err.message);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] rounded-sm h-[80vh] flex flex-col p-0 gap-0 overflow-hidden">

        {/* Header */}
        <DialogHeader className="px-6 pt-5 pb-4 border-b">
          <DialogTitle className="text-xl font-semibold text-[#101828]">
            Edit Template
          </DialogTitle>
        </DialogHeader>

        {/* Body */}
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

          {/* Content (UPDATED from description) */}
          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={formData.content || ""}
              onChange={(e) =>
                setFormData({ ...formData, content: e.target.value })
              }
              placeholder="Enter description"
            />
          </div>

          {/* Version */}
          <div className="space-y-2">
            <Label>Version</Label>
            <Input
              value={formData.version || ""}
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
                const file = e.target.files?.[0];
                if (file) handleFile(file);
              }}
            />

            {previewImage ? (
              <div className="relative border rounded-sm overflow-hidden aspect-video">
                <img
                  src={previewImage}
                  className="w-full h-full object-cover"
                  alt="Preview"
                />
                <button
                  onClick={() => {
                    setPreviewImage(null);
                    setFile(null);
                    setFormData({ ...formData, image: "" });
                  }}
                  className="absolute top-1 right-1 bg-white p-1"
                >
                  <X className="size-5" />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center border-2 border-dashed rounded-sm py-6 cursor-pointer hover:bg-gray-50"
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

          <Button className="cursor-pointer bg-primary-6 text-white hover:bg-primary-7" onClick={handleSave} disabled={isPending}>
            {isPending ? "Saving..." : "Save changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}