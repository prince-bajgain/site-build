import type { ChangeEvent } from 'react';
import { Upload } from 'lucide-react';
import Image from 'next/image';

type HeaderSectionProps = {
  logoPreviewName: string | null;
  logoPreviewUrl: string | null;
  onLogoChange: (file: File | null) => void;
  onLogoClear: () => void;
};

export default function HeaderSection({
  logoPreviewUrl,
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
            <div className="relative overflow-hidden rounded-md border border-border bg-muted">
              {logoPreviewUrl ? (
                <label className="relative h-28 w-full cursor-pointer">
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/jpg"
                    className="hidden"
                    onChange={handleLogoChange}
                  />
                  <Image
                    src={logoPreviewUrl}
                    alt="Hotel logo preview"
                    width={800}
                    height={208}
                    className="h-52 w-full object-cover"
                  />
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