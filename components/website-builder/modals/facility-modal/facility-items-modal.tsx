"use client";

import { useEffect, useState} from "react";
import { toast } from "sonner";
import { ImageIcon, UploadCloud } from "lucide-react"; // Nice visual indicators

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox"; // Upgraded standard checkbox
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { HomeFacility } from "@/schema/client/website-builder/home-facilities-schema";

interface FacilityItemAddModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "add" | "view" | "edit";
  value?: HomeFacility;

  onAdd?: (values: {
    name: string;
    image: File;
    is_visible: boolean;
  }) => Promise<void>;

  onUpdate?: (
    id: string,
    values: {
      name: string;
      is_visible: boolean;
      image?: File | undefined;
    }
  ) => Promise<void>;
}

export default function FacilityItemAddModal({
  open,
  onOpenChange,
  mode,
  value,
  onAdd,
  onUpdate,
}: FacilityItemAddModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    is_visible: true,
  });

  const [image, setImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handle local image preview generation/cleanup
  useEffect(() => {
    if (!image) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(image);
    setPreviewUrl(objectUrl);

    // Free memory when component unmounts or image changes
    return () => URL.revokeObjectURL(objectUrl);
  }, [image]);

  useEffect(() => {
    if (open) {
      setFormData({
        name: value?.name ?? "",
        is_visible: value?.is_visible ?? true,
      });
      setImage(null);
    }
  }, [open, value]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === "add" && !image) {
      toast.error("Please select an image");
      return; // Safe guard before setting loader
    }

    setIsLoading(true);

    try {
      if (mode === "add" && onAdd && image) {
        await onAdd({
          name: formData.name,
          image,
          is_visible: formData.is_visible,
        });
      }

      if (mode === "edit" && onUpdate && value) {
        await onUpdate(String(value.id), {
          name: formData.name,
          is_visible: formData.is_visible,
          image: image ?? undefined,
        });
      }

      handleOpenChange(false);
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setFormData({ name: "", is_visible: true });
      setImage(null);
    }
    onOpenChange(newOpen);
  };

  const isViewMode = mode === "view";

  const title =
    mode === "add"
      ? "Add Home Facility"
      : mode === "edit"
      ? "Edit Home Facility"
      : "Facility Details";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="max-w-md gap-6 rounded-xl"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold tracking-tight">
            {title}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Facility Name */}
          <div className="space-y-1.5">
            <Label htmlFor="name" className="text-sm font-medium">
              Facility Name
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              disabled={isViewMode || isLoading}
              placeholder="e.g. Swimming Pool, High-Speed Wi-Fi"
              className="h-10 transition-colors focus-visible:ring-primary"
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, name: e.target.value }))
              }
              required
            />
          </div>

          {/* Image Upload / Preview Management */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">
              {isViewMode ? "Facility Image" : "Image Media"}
            </Label>

            <div className="grid grid-cols-2 gap-3">
              {/* Left Column: Existing Image Reference */}
              {(mode === "edit" || mode === "view") && value?.image && (
                <div className="flex flex-col space-y-1">
                  <span className="text-xs text-muted-foreground">Current Image</span>
                  <div className="relative h-28 w-full overflow-hidden rounded-lg border bg-muted">
                    <img
                      src={value.image}
                      alt={value.name}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                </div>
              )}

              {/* Right Column: Live uploaded preview */}
              {previewUrl && !isViewMode && (
                <div className="flex flex-col space-y-1">
                  <span className="text-xs text-emerald-600 font-medium">New Preview</span>
                  <div className="relative h-28 w-full overflow-hidden rounded-lg border border-emerald-200 bg-emerald-50/20">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Upload Area Action */}
            {!isViewMode && (
              <div className="relative mt-2">
                <label
                  htmlFor="image"
                  className={`flex h-24 w-full cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-muted-foreground/30 bg-muted/30 px-4 text-center transition-all hover:bg-muted/60 ${
                    isLoading ? "pointer-events-none opacity-50" : ""
                  }`}
                >
                  <div className="flex flex-col items-center justify-center space-y-1 text-muted-foreground">
                    <UploadCloud className="h-5 w-5 stroke-[1.5]" />
                    <p className="text-xs font-medium">
                      {mode === "add" ? "Click to upload image" : "Change display image"}
                    </p>
                    <p className="text-[10px] text-muted-foreground/70">PNG, JPG, or WEBP</p>
                  </div>
                </label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  disabled={isLoading}
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setImage(file);
                  }}
                />
              </div>
            )}
          </div>

          {/* Visibility Checkbox */}
          <div className="flex items-center space-x-2 rounded-lg border bg-muted/20 p-3">
            <Checkbox
              id="is_visible"
              checked={formData.is_visible}
              disabled={isViewMode || isLoading}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({ ...prev, is_visible: !!checked }))
              }
            />
            <div className="grid gap-1.5 leading-none">
              <label
                htmlFor="is_visible"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Visible on Live Website
              </label>
              <p className="text-xs text-muted-foreground">
                Toggle whether users can view this facility asset on the front page.
              </p>
            </div>
          </div>

          {/* View Mode Technical Metadata */}
          {mode === "view" && value && (
            <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground border">
              <div><strong>Created:</strong> {new Date(value.created_at).toLocaleDateString()}</div>
              <div><strong>Updated:</strong> {new Date(value.updated_at).toLocaleDateString()}</div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => handleOpenChange(false)}
            >
              {isViewMode ? "Close" : "Cancel"}
            </Button>

            {!isViewMode && (
              <Button
                type="submit"
                className="flex-1"
                disabled={
                  isLoading ||
                  !formData.name.trim() ||
                  (mode === "add" && !image)
                }
              >
                {isLoading ? "Saving..." : mode === "add" ? "Add Facility" : "Save Changes"}
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}