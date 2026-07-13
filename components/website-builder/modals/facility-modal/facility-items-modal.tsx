"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  const [isLoading, setIsLoading] = useState(false);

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

    setIsLoading(true);

    try {
      if (mode === "add" && onAdd) {
        if (!image) {
          toast.error("Please select an image");
          return;
        }

        await onAdd({
          name: formData.name,
          image,
          is_visible: formData.is_visible,
        });
      }

      if (mode === "edit" && onUpdate && value) {
        console.log("Submitted updated image",image)
        await onUpdate(String(value.id), {
          name: formData.name,
          is_visible: formData.is_visible,
          image: image ?? undefined,
        });
      }

      onOpenChange(false);

      setFormData({
        name: "",
        is_visible: true,
      });

      setImage(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      setFormData({
        name: "",
        is_visible: true,
      });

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
      : "View Home Facility";

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        onOpenAutoFocus={(e) => e.preventDefault()}
        className="max-w-md"
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Facility Name</Label>

            <Input
              id="name"
              name="name"
              value={formData.name}
              disabled={isViewMode || isLoading}
              placeholder="Enter facility name"
              className="mt-1"
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
            />
          </div>

          {(mode === "edit" || mode === "view") && value?.image && (
            <div>
              <Label>Current Image</Label>

              <img
                src={value.image}
                alt={value.name}
                className="mt-2 h-32 w-full rounded-md border object-cover"
              />
            </div>
          )}

          {!isViewMode && (
            <div>
              <Label htmlFor="image">
                {mode === "add" ? "Image" : "Replace Image (Optional)"}
              </Label>

              <Input
                id="image"
                type="file"
                accept="image/*"
                disabled={isLoading}
                className="mt-1"
                onChange={(e) => {
                  const file = e.target.files?.[0];

                  if (file) {
                    setImage(file);
                  }
                }}
              />

              {image && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Selected: {image.name}
                </p>
              )}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              id="is_visible"
              type="checkbox"
              checked={formData.is_visible}
              disabled={isViewMode || isLoading}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  is_visible: e.target.checked,
                }))
              }
            />

            <Label htmlFor="is_visible">Visible</Label>
          </div>

          {mode === "view" && value && (
            <div className="space-y-2 rounded-md border p-3 text-sm">
              <p>
                <strong>ID:</strong> {value.id}
              </p>

              <p>
                <strong>Created:</strong> {value.created_at}
              </p>

              <p>
                <strong>Updated:</strong> {value.updated_at}
              </p>

              <p>
                <strong>Visible:</strong>{" "}
                {value.is_visible ? "Yes" : "No"}
              </p>
            </div>
          )}

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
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
                {isLoading
                  ? "Saving..."
                  : mode === "add"
                  ? "Add"
                  : "Update"}
              </Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}