'use client';

import HeroSection from './sub-section/hero';
import HeaderSection from './sub-section/header';
import AboutSection from './sub-section/about-us';
import ContactSection from './sub-section/contact-us';
import FacilitiesSection from './sub-section/facilties';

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
        <HeaderSection />
      )}

      {selectedSection.type === 'hero' && (
        <HeroSection />
      )}

      {selectedSection.type === 'about' && (
        <AboutSection />
      )}

      {selectedSection.type === 'facilities' && (
        <FacilitiesSection />
      )}
    </div>
  );
}
