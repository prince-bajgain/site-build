'use client';

import { Button } from '@/components/ui/button';
import { Eye, Send } from 'lucide-react';

export default function WebsiteBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh bg-muted/30">
      <div className="flex-1 flex flex-col">
        <header className="flex flex-col gap-3 border-b border-border bg-background px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="inline-flex w-full bg-muted p-1 sm:w-auto">
            <button className="flex-1 bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm sm:flex-none sm:px-6">
              Design
            </button>
            <button className="flex-1 px-4 py-2 text-sm font-medium text-muted-foreground sm:flex-none sm:px-6">
              Appearance
            </button>
          </div>

          <div className="flex w-full items-center gap-2 sm:w-auto">
            <Button variant="outline" size="default" className="h-9 flex-1 gap-2 rounded-none px-4 sm:h-10 sm:flex-none sm:px-6">
              Preview
              <Eye className="w-4 h-4" />
            </Button>
            <Button size="default" className="h-9 flex-1 gap-2 rounded-none bg-secondary-4 px-4 hover:bg-secondary-5 sm:h-10 sm:flex-none sm:px-6">
              Publish
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </header>

        <div className="flex-1 px-3 py-4 sm:px-5 sm:py-5">
          {children}
        </div>
      </div>
    </div>
  );
}
