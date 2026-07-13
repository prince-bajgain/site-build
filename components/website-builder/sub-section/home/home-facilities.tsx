"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import Pagination from "@/components/common/pagination";
import FacilityItemAddModal from "@/components/website-builder/modals/facility-modal/facility-items-modal";
import FacilityItemTable from "@/components/website-builder/builders/facility-builder/facility-item-table";

import {
  useCreateHomeFacility,
  useDeleteHomeFacility,
  useGetHomeFacilities,
  useUpdateHomeFacility,
} from "@/hooks/client/website-builder/use-home-facility";

type ModalMode = "add" | "view" | "edit";

interface FacilityItemSectionProps {
  openAddModalSignal?: number;
}

export default function FacilityItemSection({
  openAddModalSignal,
}: FacilityItemSectionProps) {
  const {
    data: homeFacilities = [],
    isLoading,
  } = useGetHomeFacilities();

  const { mutateAsync: createFacility } = useCreateHomeFacility();

  const { mutateAsync: updateFacility } = useUpdateHomeFacility();

  const { mutateAsync: deleteFacility } = useDeleteHomeFacility();

  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("add");
  const [selectedValue, setSelectedValue] = useState<any>(null);

  const lastHandledSignalRef = useRef<number | undefined>(
    openAddModalSignal,
  );

  const itemsPerPage = 5;

  useEffect(() => {
    if (
      typeof openAddModalSignal === "number" &&
      openAddModalSignal > 0 &&
      openAddModalSignal !== lastHandledSignalRef.current
    ) {
      setModalMode("add");
      setSelectedValue(null);
      setModalOpen(true);
    }

    lastHandledSignalRef.current = openAddModalSignal;
  }, [openAddModalSignal]);

  const totalPages = Math.max(
    1,
    Math.ceil(homeFacilities.length / itemsPerPage),
  );

  const paginatedValues = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;

    return homeFacilities.slice(
      start,
      start + itemsPerPage,
    );
  }, [homeFacilities, currentPage]);

  const toggleVisibility = async () => {
    toast.info("Visibility toggle not implemented");
  };

  const handleViewDetails = (id: number) => {
    const value = homeFacilities.find(
      (facility) => facility.id === id,
    );

    if (value) {
      setSelectedValue(value);
      setModalMode("view");
      setModalOpen(true);
    }
  };

  const handleEditDetails = (id: number) => {
    const value = homeFacilities.find(
      (facility) => facility.id === id,
    );

    if (value) {
      setSelectedValue(value);
      setModalMode("edit");
      setModalOpen(true);
    }
  };

  const handleMoveToTrash = async (id: number) => {
    try {
      await deleteFacility(id);

      toast.success("Facility deleted successfully");
    } catch (error) {
      console.error(error);

      toast.error("Failed to delete facility");
    }
  };

  const handleAddValue = async (values: {
    name: string;
    image: File;
    is_visible: boolean;
  }) => {
    try {
      await createFacility(values);

      toast.success("Facility created successfully");
      setModalOpen(false);
    } catch (error) {
      console.error(error);

      toast.error("Failed to create facility");
    }
  };

  const handleUpdateValue = async (
    id: string,
    values: {
      name: string;
      is_visible: boolean,
      image?: File | undefined,
    },
  ) => {
    try {
      await updateFacility({
        id,
        payload: values,
      });

      toast.success("Facility updated successfully");
      setModalOpen(false);
    } catch (error) {
      console.error(error);

      toast.error("Failed to update facility");
    }
  };

  if (isLoading) {
    return (
      <div className="mx-4 my-4 rounded-sm border border-border bg-background p-6 text-center text-sm text-muted-foreground">
        Loading facilities...
      </div>
    );
  }

  return (
    <>
      <div className="mx-4 my-4 overflow-hidden rounded-sm border border-border bg-background">
        <FacilityItemTable
          values={paginatedValues}
          onToggleVisibility={toggleVisibility}
          onViewDetails={handleViewDetails}
          onEditDetails={handleEditDetails}
          onMoveToTrash={handleMoveToTrash}
        />

        <div className="flex items-center justify-center border-t border-border py-3">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

      <FacilityItemAddModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        mode={modalMode}
        value={selectedValue ?? undefined}
        onAdd={handleAddValue}
        onUpdate={handleUpdateValue}
      />
    </>
  );
}