import { Upload } from 'lucide-react';

export default function HeroSection() {
  return (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter section title"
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
              className="w-full border border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-6"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Background Image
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