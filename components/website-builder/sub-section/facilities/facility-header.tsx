import { Upload } from 'lucide-react';

export default function FacilityHeaderSection() {
  return (
    <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Hotel Logo
            </label>
            <div className="border border-dashed border-border min-h-44 p-8 flex flex-col items-center justify-center cursor-pointer hover:border-foreground/50 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground mb-2" />
              <p className="text-base text-foreground text-center">
                Click or drag and drop to upload a file
              </p>
              <p className="text-xs text-muted-foreground text-center mt-1">
                PNG, JPEG (Max 5 MB)
              </p>
            </div>
          </div>
        </div>
  );
}