'use client';

import TabBarSection from '@/components/common/tabbar';
import TabButtonSection from '@/components/common/tabbuttons';

export default function WebsiteBuilderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh bg-muted/30">
      <div className="flex-1 flex flex-col">
        <header className="flex flex-col gap-3 border-b border-border bg-background px-3 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <TabBarSection />
          <TabButtonSection />
        </header>

        <div className="flex-1 px-3 py-4 sm:px-5 sm:py-5">
          {children}
        </div>
      </div>
    </div>
  );
}
