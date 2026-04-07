'use client';

import { useState } from 'react';
import SectionList from '@/components/website-builder/section-list';
import PropertiesPanel from '@/components/website-builder/properties-panel';
import { Section, DEFAULT_SECTIONS } from '@/constants/website-builder/section';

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
    <div className="ml-[-30] flex h-full gap-5 overflow-hidden">
      <div className="w-full max-w-80 border border-border bg-background p-3">
        <h2 className="px-2 pb-3 text-2xl font-medium text-foreground">Home</h2>
        <SectionList
          sections={sections}
          selectedSectionId={selectedSection?.id}
          onSectionSelect={setSelectedSection}
          onAddSection={handleAddSection}
          onDeleteSection={handleDeleteSection}
        />
      </div>

      <div className="flex-1 border border-border bg-background p-0 overflow-hidden">
        <PropertiesPanel selectedSection={selectedSection} />
      </div>
    </div>
  );
}
