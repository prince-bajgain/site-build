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
    <div className="ml-[-24] flex min-h-full items-start gap-5 overflow-visible pb-4">
      <div className="flex h-[calc(100vh-13.5rem)] w-full max-w-80 flex-col border border-border bg-background">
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

      <div className="mr-[-23] flex-1 border border-border bg-background p-0 overflow-visible">
        <PropertiesPanel selectedSection={selectedSection} />
      </div>
    </div>
  );
}
