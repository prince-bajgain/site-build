'use client';

import { useState } from 'react';

import PropertiesPanel from '@/components/website-builder/properties-panel';
import SectionList from '@/components/website-builder/section-list';
import type { PageType, Section } from '@/lib/website-builder/section';

type WebsiteBuilderEditorProps = {
  pageTitle: string;
  initialSections: Section[];
  pageType: PageType;
};

export default function  WebsiteBuilderEditor({
  pageTitle,
  initialSections,
  pageType,
}: WebsiteBuilderEditorProps) {
  const [selectedSection, setSelectedSection] = useState<Section | null>(
    initialSections[0] ?? null
  );
  const [sections, setSections] = useState(initialSections);

  const handleAddSection = () => {
    const newSection: Section = {
      id: String(sections.length + 1),
      name: 'New Section',
      type: 'custom',
    };

    setSections((currentSections) => [...currentSections, newSection]);
    setSelectedSection(newSection);
  };

  const handleDeleteSection = (id: string) => {
    setSections((currentSections) => {
      const filteredSections = currentSections.filter((section) => section.id !== id);

      if (selectedSection?.id === id) {
        setSelectedSection(filteredSections[0] ?? null);
      }

      return filteredSections;
    });
  };

  return (
    <div className="flex min-h-full flex-col items-start gap-4 overflow-visible pb-4 sm:ml-[-24] sm:flex-row sm:gap-5">
      <div className="flex h-auto w-full flex-col border border-border bg-background sm:h-[calc(100vh-13.5rem)] sm:max-w-80">
        <div className="flex items-center justify-between border-b border-border px-5 py-4.5">
          <h2 className="text-2xl font-medium text-foreground">{pageTitle}</h2>
        </div>

        <SectionList
          sections={sections}
          selectedSectionId={selectedSection?.id}
          onSectionSelect={setSelectedSection}
          onAddSection={handleAddSection}
          onDeleteSection={handleDeleteSection}
        />
      </div>

      <div className="w-full flex-1 overflow-visible border border-border bg-background p-0 sm:mr-[-23]">
        <PropertiesPanel selectedSection={selectedSection} pageType={pageType} />
      </div>
    </div>
  );
}