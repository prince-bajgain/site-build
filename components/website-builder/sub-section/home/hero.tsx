import type { ChangeEvent } from 'react';
import {Upload, X } from 'lucide-react';

type HeroSectionProps = {
  title: string;
  subTitle: string;
  onTitleChange: (value: string) => void;
  onSubTitleChange: (value: string) => void;
  backgroundPreviewName: string | null;
  backgroundPreviewUrl: string | null;
  onBackgroundImageChange: (file: File | null) => void;
  onBackgroundImageClear: () => void;
};

export default function HeroSection({
  title,
  subTitle,
  onTitleChange,
  onSubTitleChange,
  backgroundPreviewName,
  backgroundPreviewUrl,
  onBackgroundImageChange,
  onBackgroundImageClear,
}: HeroSectionProps) {
  const handleBackgroundImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    onBackgroundImageChange(file);
  };

  return (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter section title"
              value={title}
              onChange={(event) => onTitleChange(event.target.value)}
              className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Subtitle
            </label>
            <input
              type="text"
              placeholder="Enter section sub-title"
              value={subTitle}
              onChange={(event) => onSubTitleChange(event.target.value)}
              className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Background Image
            </label>
            <div className="relative overflow-hidden rounded-md border border-border bg-muted">
              {backgroundPreviewUrl ? (
                <label className="relative h-28 w-full cursor-pointer">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleBackgroundImageChange}
                  />
                  <img
                    src={backgroundPreviewUrl}
                    alt="Background preview"
                    className="h-52 w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBackgroundImageClear();
                    }}
                    className="absolute cursor-pointer right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-white/95 text-foreground shadow-md transition-colors hover:bg-white"
                    aria-label="Remove background preview"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </label>
              ) : (
                <label className="flex min-h-52 cursor-pointer flex-col items-center justify-center p-8 text-center transition-colors hover:bg-muted/70">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleBackgroundImageChange}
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