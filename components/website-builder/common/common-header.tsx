"use client";

import type { ChangeEvent } from "react";
import { useRef } from "react";
import { Upload } from "lucide-react";


type CommonHeaderSectionProps = {
  imagePreviewUrl: string | null;
  onImageChange: (file: File | null) => void;
  onImageClear: () => void;
  isLoading?: boolean;
};

export default function CommonHeaderSection({
  imagePreviewUrl,
  onImageChange,
  onImageClear,
  isLoading = false,
}: CommonHeaderSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    onImageChange(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="space-y-4 p-5">
      <div>
        <label className="text-sm font-medium text-foreground block mb-2">
          Banner Image
        </label>
        <div className="relative overflow-hidden rounded-md border border-border bg-muted">
          {imagePreviewUrl ? (
            <label className="relative h-28 w-full cursor-pointer">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={handleFileChange}
                disabled={isLoading}
              />
              <img
                src={imagePreviewUrl}
                alt="Banner preview"
                className="h-56 w-full object-cover"
              />
            </label>
          ) : (
            <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center p-8 text-center transition-colors hover:bg-muted/70">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={handleFileChange}
                disabled={isLoading}
              />
              <Upload className="mb-2 h-10 w-10 text-muted-foreground" />
              <p className="text-base text-foreground">Click or drag and drop to upload a file</p>
              <p className="mt-1 text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</p>
            </label>
          )}
        </div>
      </div>
    </div>
  );
}