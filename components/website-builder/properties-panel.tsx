'use client';

import { useState } from 'react';
import { Loader2, Plus } from 'lucide-react';

import { PAGE_TYPES, type PageType, type Section } from '@/lib/website-builder/section';
import { useHomeHeaderHero } from '@/hooks/client/website-builder/use-home-header-hero';
import { useAboutSection } from '@/hooks/client/website-builder/use-about-section';

import HeroSection from './sub-section/home/hero';
import HeaderSection from './sub-section/home/header';
import AboutHeaderSection from './sub-section/about/about-header';
import AboutSection from './sub-section/home/about-us';
import AboutContactSection from './sub-section/about/about-contact';
import ContactSection from './sub-section/home/contact-us';
import FacilitiesSection from './sub-section/home/facilties';
import RoomSuitesSection from './sub-section/home/room-suites';
import AwardsRecognitionSection from './sub-section/home/awards-recognition';
import GuestTestimonialsSection from './sub-section/home/guest-testimonials';
import BenefitsSection from './sub-section/home/benefits';
import AboutStorySection from './sub-section/about/about-story';
import AboutAchievementSection from './sub-section/about/about-achievement';
import AwardAddModal from './modals/home-modal/award-add';
import BenefitAddModal from './modals/home-modal/benefit-add';
import AboutValuesSection from './sub-section/about/about-values';
import AboutLeadershipSection from './sub-section/about/about-leadership';
import LeadershipAddModal from './modals/about-modal/leadership-add';
import RoomHeaderSection from './sub-section/rooms/rooms-header';
import RoomyRoomsSection from './sub-section/rooms/room-suites';
import RoomsContactSection from './sub-section/rooms/rooms-contact';
import RestroHeaderSection from './sub-section/restaurant-menu/restro-header';
import RestroMenuSection from './sub-section/restaurant-menu/restro-values';
import MenuAddModal from './modals/restro-modal/menu-modal';
import RestroContactSection from './sub-section/restaurant-menu/restro-contact';
import FacilityHeaderSection from './sub-section/facilities/facility-header';
import FacilityValueSection from './sub-section/facilities/facility-values';
import FacilityAddModal from './modals/facility-modal/facility-modal';
import FacilityContactSection from './sub-section/facilities/facility-contact';
import GalleryHeaderSection from './sub-section/gallery/gallery-header';
import GalleryContactSection from './sub-section/gallery/gallery-contact';
import GalleryValueSection from './sub-section/gallery/gallery-value';
import GalleryAddModal from './modals/gallery-modal/gallery-modal';
import PolicyHeaderSection from './sub-section/privacy-policy/policy-header';
import PrivacyContactSection from './sub-section/privacy-policy/privacy-contact';
import PolicyValueSection from './sub-section/privacy-policy/policy-value';
import TermsHeaderSection from './sub-section/terms-conditions/terms-header';
import TermsValueSection from './sub-section/terms-conditions/terms-value';
import TermsContactSection from './sub-section/terms-conditions/terms-contact';

interface PropertiesPanelProps {
  selectedSection: Section | null;
  pageType: PageType;
}

export default function PropertiesPanel({
  selectedSection,
  pageType,
}: PropertiesPanelProps) {
  const [, setIsRoomModalOpen] = useState(false);
  const [isAwardModalOpen, setIsAwardModalOpen] = useState(false);
  const [isBenefitModalOpen, setIsBenefitModalOpen] = useState(false);
  const [isLeadershipModalOpen, setIsLeadershipModalOpen] = useState(false);
  const [openTestimonialsSignal, setOpenTestimonialsSignal] = useState(0);
  const [, setIsRoomyRoomModalOpen] = useState(false);
  const [isRestroMenuModalOpen, setIsRestroMenuModalOpen] = useState(false);
  const [isFacilityModalOpen, setIsFacilityModalOpen] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const {
    title,
    setTitle,
    subTitle,
    setSubTitle,
    setLogoFile,
    setBackgroundImageFile,
    logoPreviewName,
    logoPreviewUrl,
    backgroundPreviewName,
    backgroundPreviewUrl,
    isDirty,
    isLoading: isHomeHeaderHeroLoading,
    isSaving: isHomeHeaderHeroSaving,
    save: saveHomeHeaderHero,
  } = useHomeHeaderHero(pageType === PAGE_TYPES.home);

  const {
    title1: aboutTitle,
    setTitle1: setAboutTitle,
    sectionImagePreviewUrl: aboutImagePreviewUrl,
    setSectionImageFile: setAboutImageFile,
    isDirty: isAboutDirty,
    isLoading: isAboutLoading,
    isSaving: isAboutSaving,
    save: saveAbout,
  } = useAboutSection(pageType === PAGE_TYPES.home);

  if (!selectedSection) {
    return (
      <div className="min-h-60 p-6 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          Select a section to edit properties
        </p>
      </div>
    );
  }

  const isRoomsSection = selectedSection.type === 'rooms' && pageType === PAGE_TYPES.home;
  const isAwardsSection = selectedSection.type === 'awards';
  const isTestimonialsSection = selectedSection.type === 'testimonials';
  const isBenefitsSection = selectedSection.type === 'benefits';
  const isValuesSection = selectedSection.type === 'values'
  const isLeadershipSection = selectedSection.type === 'leadership';
  const isRoomyRoomsSection = selectedSection.type === 'room-types' && pageType === PAGE_TYPES.rooms;
  const isRestroMenuSection = selectedSection.type === 'menu';
  const isFacilitiesSection = selectedSection.type === 'facilities';
  const isGallerySection = selectedSection.type === 'gallery';
  const isHomeHeaderOrHero = pageType === PAGE_TYPES.home && (selectedSection.type === 'header' || selectedSection.type === 'hero');

  return (
    <div className="h-auto min-h-full p-0 overflow-visible">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-2xl font-medium text-foreground">{selectedSection.name}</h2>
        {isRoomsSection ? (
          <button className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
            onClick={() => setIsRoomModalOpen(true)}
            >
            <Plus className="h-4 w-4" />
            Add More Room
          </button>
        ) : isAwardsSection ? (
          <button
            onClick={() => setIsAwardModalOpen(true)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Award
          </button>
        ) : isTestimonialsSection ? (
          <button
            onClick={() => setOpenTestimonialsSignal((prev) => prev + 1)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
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
        ) : isValuesSection ? (
          <button
            onClick={() => setIsBenefitModalOpen(true)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Value
          </button>
        ) : isFacilitiesSection ? (
          <button
            onClick={() => setIsFacilityModalOpen(true)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Facility
          </button>
        ): isLeadershipSection ? (
          <button
            onClick={() => setIsLeadershipModalOpen(true)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Member
          </button>
        ) : isRoomyRoomsSection ? (
          <button
            onClick={() => setIsRoomyRoomModalOpen(true)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add More Room
          </button>
        ) :isRestroMenuSection ? (
          <button
            onClick={() => setIsRestroMenuModalOpen(true)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Dish
          </button>
        ) : isGallerySection ? (
          <button
            onClick={() => setIsGalleryModalOpen(true)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Image
          </button>
        ) : isHomeHeaderOrHero ? (
          isDirty ? (
            <button
              className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-2 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isHomeHeaderHeroSaving || isHomeHeaderHeroLoading}
              onClick={() => void saveHomeHeaderHero()}
            >
              {isHomeHeaderHeroSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          ) : null
        ) : selectedSection.type === 'about' && pageType === PAGE_TYPES.home ? (
          isAboutDirty ? (
            <button
              className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-2 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isAboutSaving || isAboutLoading}
              onClick={() => void saveAbout()}
            >
              {isAboutSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          ) : null
        ) : (
          <button className="bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-2">
            Save Changes
          </button>
        )}
      </div>

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.home && (
        <HeaderSection
          logoPreviewName={logoPreviewName}
          logoPreviewUrl={logoPreviewUrl}
          onLogoChange={setLogoFile}
          onLogoClear={() => setLogoFile(null)}
        />
      )}

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.rooms && (
        <RoomHeaderSection />
      )}

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.restaurantMenu && (
        <RestroHeaderSection />
      )}

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.facilities && (
        <FacilityHeaderSection />
      )}

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.gallery && (
        <GalleryHeaderSection />
      )}

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.privacyPolicy && (
        <PolicyHeaderSection />
      )}

      {selectedSection.type === 'header' && pageType === PAGE_TYPES.termsConditions && (
        <TermsHeaderSection />
      )}

      {selectedSection.type === 'hero' && (
        <HeroSection
          title={title}
          subTitle={subTitle}
          onTitleChange={setTitle}
          onSubTitleChange={setSubTitle}
          backgroundPreviewName={backgroundPreviewName}
          backgroundPreviewUrl={backgroundPreviewUrl}
          onBackgroundImageChange={setBackgroundImageFile}
        />
      )}

      {selectedSection.type === 'about' && (
        <AboutSection
          story={aboutTitle}
          onStoryChange={setAboutTitle}
          imagePreviewUrl={aboutImagePreviewUrl}
          onImageChange={setAboutImageFile}
        />
      )}

      {selectedSection.type === 'facilities' && pageType === PAGE_TYPES.home && (
        <FacilitiesSection />
      )}

      {selectedSection.type === 'facilities' && pageType === PAGE_TYPES.facilities && (
        <FacilityValueSection />
      )}

      {selectedSection.type === 'rooms' && pageType === PAGE_TYPES.home && (
        <RoomSuitesSection />
      )}

      {selectedSection.type === 'room-types' && pageType === PAGE_TYPES.rooms && (
        <RoomyRoomsSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.home && (
        <ContactSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.about && (
        <AboutContactSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.rooms && (
        <RoomsContactSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.restaurantMenu && (
        <RestroContactSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.facilities && (
        <FacilityContactSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.gallery && (
        <GalleryContactSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.termsConditions && (
        <TermsContactSection />
      )}

      {selectedSection.type === 'awards' && (
        <AwardsRecognitionSection />
      )}

      {selectedSection.type === 'testimonials' && (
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

      {selectedSection.type === 'story' && pageType === PAGE_TYPES.about && (
        <AboutStorySection />
      )}

      {selectedSection.type === 'achievement' && pageType === PAGE_TYPES.about && (
        <AboutAchievementSection />
      )}

      {selectedSection.type === 'leadership' && pageType === PAGE_TYPES.about && (
        <AboutLeadershipSection />
      )}

      {selectedSection.type === 'values' && pageType === PAGE_TYPES.about && (
        <AboutValuesSection />
      )}

      {selectedSection.type === 'privacy-policy' && pageType === PAGE_TYPES.privacyPolicy && (
        <PolicyValueSection />
      )}

      {selectedSection.type === 'terms-conditions' && pageType === PAGE_TYPES.termsConditions && (
        <TermsValueSection />
      )}

      {selectedSection.type === 'contact' && pageType === PAGE_TYPES.privacyPolicy && (
        <PrivacyContactSection />
      )}

      {selectedSection.type === 'gallery' && pageType === PAGE_TYPES.gallery && (
        <GalleryValueSection />
      )}

      <LeadershipAddModal
        open={isLeadershipModalOpen}
        onOpenChange={setIsLeadershipModalOpen}
      />

      {/* <RoomyRoomAddModal
        open={isRoomModalOpen}
        onOpenChange={setIsRoomModalOpen}
      /> */}
      
      {selectedSection.type === 'menu' && (
        <RestroMenuSection />
      )}

      <MenuAddModal
        open={isRestroMenuModalOpen}
        onOpenChange={setIsRestroMenuModalOpen}
      />

      <FacilityAddModal
        open={isFacilityModalOpen}
        onOpenChange={setIsFacilityModalOpen}
      />

      <GalleryAddModal
        open={isGalleryModalOpen}
        onOpenChange={setIsGalleryModalOpen}
      />
      
    </div>
  );
}
