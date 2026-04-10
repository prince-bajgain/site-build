'use client';

import { useState } from 'react';
import SectionList from '@/components/website-builder/section-list';
import PropertiesPanel from '@/components/website-builder/properties-panel';
import { Section, DEFAULT_SECTIONS } from '@/lib/website-builder/section';

export default function WebsiteBuilderHomePage() {
  const [selectedSection, setSelectedSection] = useState<Section | null>(
    DEFAULT_SECTIONS[0]
  );
  const [sections, setSections] = useState(DEFAULT_SECTIONS);

  const handleAddSection = () => {
    const newSection: Section = {
      id: String(sections.length + 1),
      name: 'New Section',
      type: 'custom',
    };
    setSections([...sections, newSection]);
  };

  const handleDeleteSection = (id: string) => {
    const filtered = sections.filter((s) => s.id !== id);
    setSections(filtered);
    if (selectedSection?.id === id) {
      setSelectedSection(filtered[0] || null);
    }
  };

  return (
    <div className="flex min-h-full flex-col items-start gap-4 overflow-visible pb-4 sm:ml-[-24] sm:flex-row sm:gap-5">
      <div className="flex h-auto w-full flex-col border border-border bg-background sm:h-[calc(100vh-13.5rem)] sm:max-w-80">
        <div className="flex items-center justify-between border-b border-border px-5 py-4.5">
          <h2 className="text-2xl font-medium text-foreground">Home</h2>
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
        <PropertiesPanel selectedSection={selectedSection} />
      </div>
    </div>
  );
}
