'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

import { PAGE_TYPES, type PageType, type Section } from '@/lib/website-builder/section';

import HeroSection from './sub-section/hero';
import HeaderSection from './sub-section/header';
import AboutHeaderSection from './sub-section/about-header';
import AboutSection from './sub-section/about-us';
import ContactSection from './sub-section/contact-us';
import FacilitiesSection from './sub-section/facilties';
import RoomSuitesSection from './sub-section/room-suites';
import AwardsRecognitionSection from './sub-section/awards-recognition';
import GuestTestimonialsSection from './sub-section/guest-testimonials';
import BenefitsSection from './sub-section/benefits';

import AwardAddModal from './builder-modal/award-add';
import BenefitAddModal from './builder-modal/benefit-add';

interface PropertiesPanelProps {
  selectedSection: Section | null;
  pageType: PageType;
}

export default function PropertiesPanel({
  selectedSection,
  pageType,
}: PropertiesPanelProps) {
  const [isAwardModalOpen, setIsAwardModalOpen] = useState(false);
  const [isBenefitModalOpen, setIsBenefitModalOpen] = useState(false);
  const [openTestimonialsSignal, setOpenTestimonialsSignal] = useState(0);

  if (!selectedSection) {
    return (
      <div className="min-h-60 p-6 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Select a section to edit properties
        </p>
      </div>
    );
  }

  const isRoomsSection = selectedSection.type === 'rooms';
  const isAwardsSection = selectedSection.type === 'awards';
  const isTestimonialsSection = selectedSection.type === 'testimonials';
  const isBenefitsSection = selectedSection.type === 'benefits';

  return (
    <div className="h-auto min-h-full p-0 overflow-visible">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="text-2xl font-medium text-foreground">{selectedSection.name}</h2>
            {isRoomsSection ? (
              <button className="inline-flex items-center gap-2 bg-secondary-4 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5">
                <Plus className="h-4 w-4" />
                Add More Room
              </button>
            ) : isAwardsSection ? (
              <button
                onClick={() => setIsAwardModalOpen(true)}
                className="inline-flex items-center gap-2 bg-secondary-4 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
              >
                <Plus className="h-4 w-4" />
                Add New Award
              </button>
            ) : isTestimonialsSection ? (
              <button
                onClick={() => setOpenTestimonialsSignal((prev) => prev + 1)}
                className="inline-flex items-center gap-2 bg-secondary-4 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
              >
                <Plus className="h-4 w-4" />
                Add New Testimonials
              </button>
            ) : isBenefitsSection ? (
              <button
                onClick={() => setIsBenefitModalOpen(true)}
                className="inline-flex items-center gap-2 bg-secondary-4 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
              >
                <Plus className="h-4 w-4" />
                Add New Benefit
              </button>
            ) : (
              <button className="bg-secondary-4 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5">
                Save Changes
              </button>
            )}
      </div>

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.home && (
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

      {selectedSection.type === 'rooms' && (
        <RoomSuitesSection />
      )}

      {selectedSection.type==='contact' && (
        <ContactSection />
      )}
      
      {selectedSection.type==='awards' && (
        <AwardsRecognitionSection />
      )}

      {selectedSection.type==='testimonials' && (
        <GuestTestimonialsSection openAddModalSignal={openTestimonialsSignal} />
      )}

      {selectedSection.type === 'benefits' && (
        <BenefitsSection />
      )}

      <AwardAddModal
        open={isAwardModalOpen}
        onOpenChange={setIsAwardModalOpen}
      />

      <BenefitAddModal
        open={isBenefitModalOpen}
        onOpenChange={setIsBenefitModalOpen}
      />

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.about && (
        <AboutHeaderSection />
      )}

    </div>
  );
}
