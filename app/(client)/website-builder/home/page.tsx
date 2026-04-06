'use client';

import { useState } from 'react';
import SectionList from '@/components/website-builder/section-list';
import PropertiesPanel from '@/components/website-builder/properties-panel';

interface Section {
  id: string;
  name: string;
  type: string;
}

const DEFAULT_SECTIONS: Section[] = [
  { id: '1', name: 'Header', type: 'header' },
  { id: '2', name: 'Hero Section', type: 'hero' },
  { id: '3', name: 'About Us', type: 'about' },
  { id: '4', name: 'Facilities', type: 'facilities' },
  { id: '5', name: 'Room & Suites', type: 'rooms' },
  { id: '6', name: 'Awards and Recognition', type: 'awards' },
  { id: '7', name: 'Guest Testimonials', type: 'testimonials' },
  { id: '8', name: 'Benefits', type: 'benefits' },
  { id: '9', name: 'Contact Us', type: 'contact' },
];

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
