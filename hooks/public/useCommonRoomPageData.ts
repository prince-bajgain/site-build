"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchRoomContent,
  fetchRoomFacilityCategories,
  fetchRoomFacilityItems,
  fetchRoomTypes,
} from "@/store/features/template/room-content-slice";
import { useEffect } from "react";

export const useCommonRoomPageData = () => {
  const dispatch = useAppDispatch();

  const roomStatus = useAppSelector(
    (state) => state.roomContentSlice.roomStatus
  );

  const roomData = useAppSelector(
    (state) => state.roomContentSlice.rooms
  );

  const roomTypes = useAppSelector(
    (state) => state.roomContentSlice.roomTypes
  );

  const roomTypesStatus = useAppSelector(
    (state) => state.roomContentSlice.roomTypesStatus
  );

  const categories = useAppSelector(
    (state) => state.roomContentSlice.roomFacilityCategories
  );

  const categoryStatus = useAppSelector(
    (state) => state.roomContentSlice.roomFacilityCategoriesStatus
  );

  const facilityItems = useAppSelector(
    (state) => state.roomContentSlice.roomFacilityItems
  );

  const facilityItemsStatus = useAppSelector(
    (state) => state.roomContentSlice.roomFacilityItemsStatus
  );

  // Pagination selectors
  const currentPage = useAppSelector(
    (state) => state.roomContentSlice.currentPage
  );

  const totalPages = useAppSelector(
    (state) => state.roomContentSlice.totalPages
  );

  const totalCount = useAppSelector(
    (state) => state.roomContentSlice.totalCount
  );

  const error = useAppSelector(
    (state) => state.roomContentSlice.error
  );

  const loading = roomStatus === "loading";

  useEffect(() => {
    dispatch(fetchRoomContent({ page: 1 }));
    dispatch(fetchRoomTypes());
    dispatch(fetchRoomFacilityCategories());
    dispatch(fetchRoomFacilityItems());
  }, [dispatch]);

  return {
    roomData,
    categories,
    roomTypes,
    facilityItems,
    loading,
    error,
    categoryLoading: categoryStatus === "loading",
    roomTypesLoading: roomTypesStatus === "loading",
    facilityItemsLoading: facilityItemsStatus === "loading",
    currentPage,
    totalPages,
    totalCount,
  };
};