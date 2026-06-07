"use client";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  fetchRoomContent,
  fetchRoomFacilityCategories,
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

  const error = useAppSelector(
    (state) => state.roomContentSlice.error
  );

  const loading = roomStatus === "loading";

  useEffect(() => {
    dispatch(fetchRoomContent());
    dispatch(fetchRoomTypes());
    dispatch(fetchRoomFacilityCategories());
  }, [dispatch]);

  return {
    roomData,
    categories,
    roomTypes,
    loading,
    error,
    categoryLoading: categoryStatus === "loading",
    roomTypesLoading: roomTypesStatus === "loading",
  };
};