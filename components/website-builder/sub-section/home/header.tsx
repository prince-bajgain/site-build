import type { ChangeEvent } from 'react';
import { Upload } from 'lucide-react';

type HeaderSectionProps = {
  logoPreviewName: string | null;
  onLogoChange: (file: File | null) => void;
};

export default function HeaderSection({
  logoPreviewName,
  onLogoChange,
}: HeaderSectionProps) {
  const handleLogoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    onLogoChange(file);
  };

  return (
    <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Hotel Logo
            </label>
            <label className="border border-dashed border-border min-h-44 p-8 flex flex-col items-center justify-center cursor-pointer hover:border-foreground/50 transition-colors">
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                className="hidden"
                onChange={handleLogoChange}
              />
              <Upload className="w-8 h-8 text-muted-foreground mb-2" />
              <p className="text-base text-foreground text-center">
                Click or drag and drop to upload a file
              </p>
              <p className="text-xs text-muted-foreground text-center mt-1">
                PNG, JPEG (Max 5 MB)
              </p>
              {logoPreviewName && (
                <p className="mt-3 text-xs text-muted-foreground text-center break-all">
                  Selected: {logoPreviewName}
                </p>
              )}
            </label>
          </div>
        </div>
  );
}