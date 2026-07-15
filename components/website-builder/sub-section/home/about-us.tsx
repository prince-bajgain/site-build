import type { ChangeEvent } from 'react';
import { SunEditorRichTextEditor } from "@/components/common/text-editor/sun-editor-rich-text"
import { Upload } from "lucide-react"
import Image from 'next/image';

type AboutSectionProps = {
  story: string;
  onStoryChange: (value: string) => void;
  imagePreviewUrl: string | null;
  onImageChange: (file: File | null) => void;
};

export default function AboutSection({
  story,
  onStoryChange,
  imagePreviewUrl,
  onImageChange,
}: AboutSectionProps) {
    const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] ?? null;
      onImageChange(file);
    };

    return (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Tell Story of Your Hotel
            </label>
            <SunEditorRichTextEditor
                value={story}
                onChange={onStoryChange}
                placeholder="Enter the story of your hotel, its history, values, and what makes it unique."
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Image
            </label>
            <div className="relative overflow-hidden rounded-md border border-border bg-muted">
              {imagePreviewUrl ? (
                <label className="relative h-28 w-full cursor-pointer">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                  <Image
                    src={imagePreviewUrl}
                    alt="About section preview"
                    className="h-100 w-full object-cover"
                    width={800}
                    height={208}
                  />
                </label>
              ) : (
                <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center p-8 text-center transition-colors hover:bg-muted/70">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                  <Upload className="mb-2 h-10 w-10 text-muted-foreground" />
                  <p className="text-base text-foreground">Click or drag and drop to upload a file</p>
                  <p className="mt-1 text-xs text-muted-foreground">PNG, JPEG (Max 5 MB)</p>
                </label>
              )}
            </div>
          </div>
        </div>
    )        
}