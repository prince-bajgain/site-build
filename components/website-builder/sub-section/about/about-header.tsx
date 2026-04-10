import { Upload } from 'lucide-react';

export default function AboutHeaderSection() {
  return (
    <div className="space-y-4 p-5">
      <div>
        <label className="mb-2 block text-sm font-medium text-foreground">
          About Page Banner
        </label>
        <div className="flex min-h-44 cursor-pointer flex-col items-center justify-center border border-dashed border-border p-8 transition-colors hover:border-foreground/50">
          <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
          <p className="text-center text-base text-foreground">
            Click or drag and drop to upload a banner image
          </p>
          <p className="mt-1 text-center text-xs text-muted-foreground">
            PNG, JPEG (Max 5 MB)
          </p>
        </div>
      </div>
    </div>
  );
}