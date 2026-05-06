import type { ChangeEvent } from 'react';
import { Image as ImageIcon, Upload, X } from 'lucide-react';

type HeaderSectionProps = {
  logoPreviewName: string | null;
  logoPreviewUrl: string | null;
  onLogoChange: (file: File | null) => void;
  onLogoClear: () => void;
};

export default function HeaderSection({
  logoPreviewName,
  logoPreviewUrl,
  onLogoChange,
  onLogoClear,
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
            <div className="relative overflow-hidden rounded-md border border-border bg-muted">
              {logoPreviewUrl ? (
                <label className="relative h-28 w-full cursor-pointer">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleLogoChange}
                  />
                  <img
                    src={logoPreviewUrl}
                    alt="Hotel logo preview"
                    className="h-52 w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onLogoClear();
                    }}
                    className="absolute cursor-pointer right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-sm bg-white/95 text-foreground shadow-md transition-colors hover:bg-white"
                    aria-label="Remove logo preview"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </label>
              ) : (
                <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center p-8 text-center transition-colors hover:bg-muted/70">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleLogoChange}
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