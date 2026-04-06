'use client';

import { Upload } from 'lucide-react';

interface Section {
  id: string;
  name: string;
  type: string;
}

interface PropertiesPanelProps {
  selectedSection: Section | null;
}

export default function PropertiesPanel({
  selectedSection,
}: PropertiesPanelProps) {
  if (!selectedSection) {
    return (
      <div className="h-full p-6 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Select a section to edit properties
        </p>
      </div>
    );
  }

  return (
    <div className="h-full p-0 overflow-y-auto">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-2xl font-medium text-foreground">{selectedSection.name}</h2>
        <button className="bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-blue-800 transition-colors">
          Save Changes
        </button>
      </div>

      {selectedSection.type === 'header' && (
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
      )}

      {selectedSection.type !== 'header' && (
        <div className="space-y-4 p-5">
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Section Title
            </label>
            <input
              type="text"
              placeholder="Enter section title"
              className="w-full px-3 py-2 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground block mb-2">
              Section Description
            </label>
            <textarea
              placeholder="Enter section description"
              className="w-full px-3 py-2 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={4}
            />
          </div>
        </div>
      )}
    </div>
  );
}
