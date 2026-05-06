import type { ChangeEvent } from 'react';
import { Upload } from 'lucide-react';

type HeroSectionProps = {
  title: string;
  subTitle: string;
  onTitleChange: (value: string) => void;
  onSubTitleChange: (value: string) => void;
  backgroundPreviewName: string | null;
  onBackgroundImageChange: (file: File | null) => void;
};

export default function HeroSection({
  title,
  subTitle,
  onTitleChange,
  onSubTitleChange,
  backgroundPreviewName,
  onBackgroundImageChange,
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
            <label className="border border-dashed border-border min-h-44 p-8 flex flex-col items-center justify-center cursor-pointer hover:border-foreground/50 transition-colors">
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={handleBackgroundImageChange}
              />
              <Upload className="w-8 h-8 text-muted-foreground mb-2" />
              <p className="text-base text-foreground text-center">
                Click or drag and drop to upload a file
              </p>
              <p className="text-xs text-muted-foreground text-center mt-1">
                PNG, JPEG (Max 5 MB)
              </p>
              {backgroundPreviewName && (
                <p className="mt-3 text-xs text-muted-foreground text-center break-all">
                  Selected: {backgroundPreviewName}
                </p>
              )}
            </label>
          </div>
        </div>
  );
}