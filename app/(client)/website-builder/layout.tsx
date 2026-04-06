'use client';

import { Button } from '@/components/ui/button';
import { Eye, Send } from 'lucide-react';

export default function WebsiteBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-muted/30">
      <div className="flex-1 flex flex-col">
        <header className="border-b border-border bg-background px-5 py-3 flex items-center justify-between">
          <div className="inline-flex bg-muted p-1">
            <button className="bg-background px-6 py-2 text-sm font-medium text-foreground shadow-sm">
              Design
            </button>
            <button className="px-6 py-2 text-sm font-medium text-muted-foreground">
              Appearance
            </button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="default" className="gap-2 rounded-none px-6">
              Preview
              <Eye className="w-4 h-4" />
            </Button>
            <Button size="default" className="gap-2 rounded-none bg-primary hover:bg-blue-800 px-6">
              Publish
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-hidden px-5 py-5">
          {children}
        </div>
      </div>
    </div>
  );
}
