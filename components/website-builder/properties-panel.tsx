'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader2, Plus } from 'lucide-react';

import { PAGE_TYPES, type PageType, type Section } from '@/lib/website-builder/section';
import { useHomeHeaderHero } from '@/hooks/client/website-builder/use-home-header-hero';
import { useAboutSection } from '@/hooks/client/website-builder/use-about';
import { useAboutValues } from '@/hooks/client/website-builder/use-about-values';

import HeroSection from './sub-section/home/hero';
import HeaderSection from './sub-section/home/header';
import CommonHeaderSection from './common/common-header';
import { useCommonHeader } from '@/hooks/client/website-builder/use-common-header';
import ContactSection from './common/contact-us';
import AboutSection from './sub-section/home/about-us';
import RoomSuitesSection from './sub-section/home/home-room-suites';
import AwardsRecognitionSection from './sub-section/home/awards-recognition';
import GuestTestimonialsSection from './sub-section/home/guest-testimonials';
import BenefitsSection from './sub-section/home/benefits';
import AboutStorySection from './sub-section/about/about-story';
import AboutAchievementSection from './sub-section/about/about-achievement';
import BenefitAddModal from './modals/home-modal/benefit-add';
import AboutValuesSection from './sub-section/about/about-values';
import AboutLeadershipSection from './sub-section/about/about-leadership';
import RoomyRoomsSection from './sub-section/rooms/room-suites';
import RestroMenuSection from './sub-section/restaurant-menu/restro-values';
import MenuAddModal from './modals/restro-modal/menu-modal';
import RestroControls from './builders/restro-builder/restro-controls';
import CategoryModal from './modals/restro-modal/category-modal';
import { useRestaurantMenuItems } from '@/hooks/client/website-builder/use-restaurant-menu-items';
import { useGalleryCategories } from '@/hooks/client/website-builder/use-gallery-categories';
import { useGalleryImages } from '@/hooks/client/website-builder/use-gallery-images';
import FacilityValueSection from './common/facility-values';
import HomeFacilitiesSection from './sub-section/home/home-facilities';
import FacilityCategorySection from './sub-section/home/home-facility-categories';
import FloorSection from './sub-section/home/home-room-floors';
import GalleryValueSection from './sub-section/gallery/gallery-value';
import GalleryAddModal from './modals/gallery-modal/gallery-modal';
import GalleryCategoryModal from './modals/gallery-modal/category-modal';
import PolicyValueSection from './sub-section/privacy-policy/policy-value';
import TermsValueSection from './sub-section/terms-conditions/terms-value';
import { usePolicyContent } from '@/hooks/client/website-builder/use-policy-content';
import FloorAddModal from './modals/room-modal/floor-modal';

interface PropertiesPanelProps {
  selectedSection: Section | null;
  pageType: PageType;
}

export default function PropertiesPanel({
  selectedSection,
  pageType,
}: PropertiesPanelProps) {
  const [openRoomTypeSignal, setOpenRoomTypeSignal] = useState(0);
  const [openAwardsSignal, setOpenAwardsSignal] = useState(0);
  const [openBenefitsSignal, setOpenBenefitsSignal] = useState(0);
  const [isBenefitModalOpen, setIsBenefitModalOpen] = useState(false);
  const [isLeadershipModalOpen, setIsLeadershipModalOpen] = useState(false);
  const [openTestimonialsSignal, setOpenTestimonialsSignal] = useState(0);
  const [openFacilitiesSignal, setOpenFacilitiesSignal] = useState(0);
  const [openFacilityCategorySignal, setOpenFacilityCategorySignal] = useState(0);
  const [openFacilityItemSignal, setOpenFacilityItemSignal] = useState(0);
  const [openRoomFloorSignal, setOpenRoomFloorSignal] = useState(0);
  const [isFloorModalOpen, setIsFloorModalOpen] = useState(false);
  const [openValuesSignal, setOpenValuesSignal] = useState<number>(0);
  const [isRestroMenuModalOpen, setIsRestroMenuModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [isGalleryCategoryModalOpen, setIsGalleryCategoryModalOpen] = useState(false);
  const [openLeadershipSignal, setOpenLeadershipSignal] = useState(0);
  const [isContactDirty, setIsContactDirty] = useState(false);
  const [isContactLoading, setIsContactLoading] = useState(false);
  const [isContactSaving, setIsContactSaving] = useState(false);
  const [isContactSaveHandlerReady, setIsContactSaveHandlerReady] = useState(false);
  const contactSaveHandlerRef = useRef<null | (() => Promise<void>)>(null);
  const policyPageType =
    pageType === PAGE_TYPES.privacyPolicy || pageType === PAGE_TYPES.termsConditions
      ? pageType
      : null;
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
    teamMemberCounts,
    setTeamMemberCounts,
    yearOfEstablishment,
    setYearOfEstablishment,
    happyGuestsCount,
    setHappyGuestsCount,
    awardsCount,
    setAwardsCount,
    isDirty: isAboutDirty,
    isLoading: isAboutLoading,
    isSaving: isAboutSaving,
    save: saveAbout,
  } = useAboutSection(pageType === PAGE_TYPES.home || pageType === PAGE_TYPES.about);
  const [vegFilter, setVegFilter] = useState<"all" | "veg" | "non-veg">("all");

  const {
    values: aboutValues,
    addValue,
    updateValue,
    deleteValue,
    toggleVisibility,
    save: saveAboutValues,
  } = useAboutValues(pageType === PAGE_TYPES.about);
  const {
    content: policyContent,
    setContent: setPolicyContent,
    isLoading: isPolicyLoading,
    isSaving: isPolicySaving,
    isDirty: isPolicyDirty,
    save: savePolicyContent,
  } = usePolicyContent(policyPageType);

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
  const { addMenuItem, updateMenuItem } = useRestaurantMenuItems(isRestroMenuSection);
  const isFacilitiesSection = selectedSection.type === 'facilities';
  const isHomeFacilitiesSection = isFacilitiesSection && pageType === PAGE_TYPES.home;
  const isFacilityCategoriesSection = selectedSection.type === 'facility-categories' && pageType === PAGE_TYPES.home;
  const isRooomFloorsSection = selectedSection.type === 'floors' && pageType === PAGE_TYPES.home;
  const isGallerySection = selectedSection.type === 'gallery';
  const { categories: galleryCategories } = useGalleryCategories(isGallerySection);
  const { addImage: addImageFromPanel } = useGalleryImages(isGallerySection);
  const isHomeHeaderOrHero = pageType === PAGE_TYPES.home && (selectedSection.type === 'header' || selectedSection.type === 'hero');
  const isCommonHeader = selectedSection.type === 'header' && pageType !== PAGE_TYPES.home;
  const isPolicySection =
    (selectedSection.type === 'privacy-policy' && pageType === PAGE_TYPES.privacyPolicy) ||
    (selectedSection.type === 'terms-conditions' && pageType === PAGE_TYPES.termsConditions);

  const {
    imagePreviewUrl: commonImagePreviewUrl,
    setFile: setCommonImageFile,
    clearFile: clearCommonImageFile,
    isLoading: isCommonLoading,
    isSaving: isCommonSaving,
    isDirty: isCommonDirty,
    save: saveCommonHeader,
  } = useCommonHeader(isCommonHeader ? pageType : null);

  useEffect(() => {
    if (selectedSection?.type !== 'contact') {
      setIsContactSaveHandlerReady(false);
    }
  }, [selectedSection?.type]);

  return (
    <div className="h-auto min-h-full p-0 overflow-visible">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-2xl font-medium text-foreground">{selectedSection.name}</h2>
        {isRoomsSection ? (
          <button className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
            onClick={() => setOpenRoomTypeSignal((prev) => prev + 1)}
            >
            <Plus className="h-4 w-4" />
            Add New Room Type
          </button>
        ) : isAwardsSection ? (
          <button
            onClick={() => setOpenAwardsSignal((prev) => prev + 1)}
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
            onClick={() => setOpenBenefitsSignal((prev) => prev + 1)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Benefit
          </button>
        ) : isValuesSection ? (
          <button
            onClick={() => setOpenValuesSignal((prev) => prev + 1)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Value
          </button>
        ) : isHomeFacilitiesSection ? (
            <button
              onClick={() => setOpenFacilityItemSignal((prev) => prev + 1)}
              className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
            >
              <Plus className="h-4 w-4" />
              Add Facility Item
            </button>
        ) : isFacilityCategoriesSection ? (
            <button
              onClick={() => setOpenFacilityCategorySignal((prev) => prev + 1)}
              className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
            >
              <Plus className="h-4 w-4" />
              Add Facility Category
            </button>
        ) :  isRooomFloorsSection ? (
            <button
              onClick={() => setOpenRoomFloorSignal((prev) => prev + 1)}
              className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
            >
              <Plus className="h-4 w-4" />
              Add Room Floor
            </button>
        ) :  isFacilitiesSection ? (
          <button
            onClick={() => setOpenFacilitiesSignal((prev) => prev + 1)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Facility
          </button>
        ): isLeadershipSection ? (
          <button
            onClick={() => setOpenLeadershipSignal((prev) => prev + 1)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add New Member
          </button>
        ) : isRoomyRoomsSection ? (
          <button
            onClick={() => setOpenRoomTypeSignal((prev) => prev + 1)}
            className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
          >
            <Plus className="h-4 w-4" />
            Add More Room
          </button>
        ) : isRestroMenuSection ? (
          <RestroControls
            onSearchChange={(v) => setSearchQuery?.(v)}
            onAddCategory={() => setIsCategoryModalOpen(true)}
            onAddDish={() => setIsRestroMenuModalOpen(true)}
          />
        ) : isGallerySection ? (
          <div className="inline-flex items-center gap-2">
            <button
              onClick={() => setIsGalleryCategoryModalOpen(true)}
              className="inline-flex items-center gap-2 border border-neutral-4 px-4 py-2 text-sm font-medium text-neutral-8 bg-neutral-2 hover:bg-neutral-3"
            >
              <Plus className="h-4 w-4" />
              Add Category
            </button>
            <button
              onClick={() => setIsGalleryModalOpen(true)}
              className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-secondary-5"
            >
              <Plus className="h-4 w-4" />
              Add New Image
            </button>
          </div>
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
        ) : isCommonHeader ? (
          isCommonDirty ? (
            <button
              className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-2 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={isCommonSaving || isCommonLoading}
              onClick={() => void saveCommonHeader()}
            >
              {isCommonSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          ) : null
        ) : (selectedSection.type === 'about' && pageType === PAGE_TYPES.home) ||
          (pageType === PAGE_TYPES.about && (selectedSection.type === 'story' || selectedSection.type === 'achievement')) ? (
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
          ) : selectedSection.type === 'contact' ? (
            isContactDirty ? (
              <button
                className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-2 disabled:cursor-not-allowed disabled:opacity-70"
                  disabled={isContactSaving || isContactLoading || !isContactSaveHandlerReady}
                onClick={() => void contactSaveHandlerRef.current?.()}
              >
                {isContactSaving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Save Changes'
                )}
              </button>
            ) : null
          ) : isPolicySection ? (
            isPolicyDirty ? (
              <button
                className="inline-flex items-center gap-2 bg-primary-6 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-2 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={isPolicySaving || isPolicyLoading}
                onClick={() => void savePolicyContent()}
              >
                {isPolicySaving ? (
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

      {selectedSection.type === 'header' && pageType != PAGE_TYPES.home && (
        <CommonHeaderSection
          imagePreviewUrl={commonImagePreviewUrl}
          onImageChange={setCommonImageFile}
          onImageClear={clearCommonImageFile}
          isLoading={isCommonLoading}
        />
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
        <HomeFacilitiesSection
          openAddModalSignal={openFacilityItemSignal}
        />
      )}

      {selectedSection.type === 'facility-categories' && pageType === PAGE_TYPES.home && (
        <FacilityCategorySection
          openAddModalSignal={openFacilityCategorySignal}
        />
      )}

      {selectedSection.type === 'floors' && pageType === PAGE_TYPES.home && (
        <FloorSection
          openAddModalSignal={openRoomFloorSignal}
        />
      )}

      {selectedSection.type === 'facilities' && pageType !== PAGE_TYPES.home && (
        <FacilityValueSection openAddModalSignal={openFacilitiesSignal} />
      )}

      {selectedSection.type === 'rooms' && pageType === PAGE_TYPES.home && (
        <RoomSuitesSection openAddModalSignal={openRoomTypeSignal} />
      )}

      {selectedSection.type === 'room-types' && pageType === PAGE_TYPES.rooms && (
        <RoomyRoomsSection openAddModalSignal={openRoomTypeSignal} />
      )}

      {selectedSection.type === 'contact' && (
        <ContactSection
          onDirtyChange={setIsContactDirty}
          onRegisterSave={(save) => {
            contactSaveHandlerRef.current = save;
            setIsContactSaveHandlerReady(true);
          }}
          onSavingChange={setIsContactSaving}
          onLoadingChange={setIsContactLoading}
        />
      )}

      {selectedSection.type === 'awards' && (
        <AwardsRecognitionSection openAddModalSignal={openAwardsSignal} />
      )}

      {selectedSection.type === 'testimonials' && (
        <GuestTestimonialsSection openAddModalSignal={openTestimonialsSignal} />
      )}

      {selectedSection.type === 'benefits' && (
        <BenefitsSection openAddModalSignal={openBenefitsSignal} />
      )}

      <BenefitAddModal
        open={isBenefitModalOpen}
        onOpenChange={setIsBenefitModalOpen}
      />

      <FloorAddModal
        open={isFloorModalOpen}
        onOpenChange={setIsFloorModalOpen}
        mode={"add"}
      />

      {selectedSection.type === 'story' && pageType === PAGE_TYPES.about && (
        <AboutStorySection
          story={aboutTitle}
          onStoryChange={setAboutTitle}
          imagePreviewUrl={aboutImagePreviewUrl}
          onImageChange={setAboutImageFile}
        />
      )}

      {selectedSection.type === 'achievement' && pageType === PAGE_TYPES.about && (
        <AboutAchievementSection
          teamMemberCounts={teamMemberCounts}
          yearOfEstablishment={yearOfEstablishment}
          happyGuestsCount={happyGuestsCount}
          awardsCount={awardsCount}
          onTeamMemberCountsChange={setTeamMemberCounts}
          onYearOfEstablishmentChange={setYearOfEstablishment}
          onHappyGuestsCountChange={setHappyGuestsCount}
          onAwardsCountChange={setAwardsCount}
        />
      )}

      {selectedSection.type === 'leadership' && pageType === PAGE_TYPES.about && (
        <AboutLeadershipSection openAddModalSignal={openLeadershipSignal} />
      )}

      {selectedSection.type === 'values' && pageType === PAGE_TYPES.about && (
        <AboutValuesSection 
          values={aboutValues}
          openAddModalSignal={openValuesSignal}
          onAddValue={addValue}
          onUpdateValue={updateValue}
          onDeleteValue={deleteValue}
          onToggleVisibility={toggleVisibility}
        />
      )}

      {selectedSection.type === 'privacy-policy' && pageType === PAGE_TYPES.privacyPolicy && (
        <PolicyValueSection
          content={policyContent}
          onContentChange={setPolicyContent}
          isLoading={isPolicyLoading}
        />
      )}

      {selectedSection.type === 'terms-conditions' && pageType === PAGE_TYPES.termsConditions && (
        <TermsValueSection
          content={policyContent}
          onContentChange={setPolicyContent}
          isLoading={isPolicyLoading}
        />
      )}

      {selectedSection.type === 'gallery' && pageType === PAGE_TYPES.gallery && (
        <GalleryValueSection />
      )}

      {selectedSection.type === 'menu' && (
        <RestroMenuSection searchQuery={searchQuery} vegFilter={vegFilter} onVegFilterChange={(v) => setVegFilter(v as any)} />
      )}

      <MenuAddModal
        open={isRestroMenuModalOpen}
        onOpenChange={setIsRestroMenuModalOpen}
        onAdd={addMenuItem}
        onUpdate={updateMenuItem}
      />

      <CategoryModal
        open={isCategoryModalOpen}
        onOpenChange={setIsCategoryModalOpen}
      />

      <GalleryAddModal
        open={isGalleryModalOpen}
        onOpenChange={setIsGalleryModalOpen}
        categories={galleryCategories}
        onAdd={async (file, categoryId) => {
          try {
            await addImageFromPanel(file, categoryId);
            setIsGalleryModalOpen(false);
          } catch (e) {
            console.error(e);
          }
        }}
        />
      <GalleryCategoryModal
        open={isGalleryCategoryModalOpen}
        onOpenChange={setIsGalleryCategoryModalOpen}
      />      
    </div>
  );
}
