import {
  getRoomFacilityCategories,
  getRoomFacilityItems,
  getRooms,
  getRoomTypes,
} from "@/services/public/room.api";

import {
  Room,
  RoomFacilityCategory,
  RoomFacilityItem,
  RoomType,
} from "@/schema/public/room";

import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";


type RoomContentState = {
  rooms: Room[];
  roomStatus: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;

  roomFacilityCategories: RoomFacilityCategory[];
  roomFacilityCategoriesStatus:
  | "idle"
  | "loading"
  | "succeeded"
  | "failed";
  roomFacilityCategoriesError: string | null;

  roomFacilityItems: RoomFacilityItem[];
  roomFacilityItemsStatus: "idle" | "loading" | "succeeded" | "failed";
  roomFacilityItemsError: string | null;

  roomTypes: RoomType[];
  roomTypesStatus: "idle" | "loading" | "succeeded" | "failed";
  roomTypesError: string | null;
};





const initialState: RoomContentState = {
  rooms: [],
  roomStatus: "idle",
  error: null,

  roomFacilityCategories: [],
  roomFacilityCategoriesStatus: "idle",
  roomFacilityCategoriesError: null,

  roomFacilityItems: [],
  roomFacilityItemsStatus: "idle",
  roomFacilityItemsError: null,

  roomTypes: [],
  roomTypesStatus: "idle",
  roomTypesError: null,
};



export const fetchRoomContent = createAsyncThunk(
  "roomContent/fetchRoomContent",
  async (roomTypeId?: number) => {
    const rooms = await getRooms(roomTypeId);
    return rooms;
  }
);

export const fetchRoomFacilityItems = createAsyncThunk(
  "roomContent/fetchRoomFacilityItems",
  async () => {
    const res = await getRoomFacilityItems();
    return res;
  }
);

export const fetchRoomTypes = createAsyncThunk(
  "roomContent/fetchRoomTypes",
  async () => {
    const res = await getRoomTypes();
    return res;
  }
);

export const fetchRoomFacilityCategories = createAsyncThunk(
  "roomContent/fetchRoomFacilityCategories",
  async () => {
    const res = await getRoomFacilityCategories();

    return res;
  }
);


const roomContentSlice = createSlice({
  name: "roomContent",
  initialState,
  reducers: {
    setRoomContent: (state, action: PayloadAction<Room[]>) => {
      state.rooms = action.payload;
      state.roomStatus = "succeeded";
    },

    setRoomFacilityCategories: (
      state,
      action: PayloadAction<RoomFacilityCategory[]>
    ) => {
      state.roomFacilityCategories = action.payload;
      state.roomFacilityCategoriesStatus = "succeeded";
    },

    setRoomTypes: (state, action: PayloadAction<RoomType[]>) => {
      state.roomTypes = action.payload;
      state.roomTypesStatus = "succeeded";
    },

    setRoomFacilityItems: (
      state,
      action: PayloadAction<RoomFacilityItem[]>
    ) => {
      state.roomFacilityItems = action.payload;
      state.roomFacilityItemsStatus = "succeeded";
    },
    
    setRoomContentLoading: (state) => {
      state.roomStatus = "loading";
    },

    setRoomContentError: (state, action: PayloadAction<string>) => {
      state.roomStatus = "failed";
      state.error = action.payload;
    },

    clearRoomContent: () => initialState,
  },

  extraReducers: (builder) => {


    builder
      .addCase(fetchRoomContent.pending, (state) => {
        state.roomStatus = "loading";
        state.error = null;
      })
      .addCase(fetchRoomContent.fulfilled, (state, action) => {
        state.rooms = action.payload;
        state.roomStatus = "succeeded";
      })
      .addCase(fetchRoomContent.rejected, (state, action) => {
        state.roomStatus = "failed";
        state.error =
          action.error.message ?? "Failed to load room content";
      });


    builder
      .addCase(fetchRoomFacilityCategories.pending, (state) => {
        state.roomFacilityCategoriesStatus = "loading";
        state.roomFacilityCategoriesError = null;
      })
      .addCase(fetchRoomFacilityCategories.fulfilled, (state, action) => {
        state.roomFacilityCategories = action.payload.data;
        state.roomFacilityCategoriesStatus = "succeeded";
      })
      .addCase(fetchRoomFacilityCategories.rejected, (state, action) => {
        state.roomFacilityCategoriesStatus = "failed";
        state.roomFacilityCategoriesError =
          action.error.message ?? "Failed to load categories";
      });

    builder
      .addCase(fetchRoomTypes.pending, (state) => {
        state.roomTypesStatus = "loading";
        state.roomTypesError = null;
      })
      .addCase(fetchRoomTypes.fulfilled, (state, action) => {
        state.roomTypes = action.payload;
        state.roomTypesStatus = "succeeded";
      })
      .addCase(fetchRoomTypes.rejected, (state, action) => {
        state.roomTypesStatus = "failed";
        state.roomTypesError =
          action.error.message ?? "Failed to load room types";
      });

    builder
      .addCase(fetchRoomFacilityItems.pending, (state) => {
        state.roomFacilityItemsStatus = "loading";
        state.roomFacilityItemsError = null;
      })
      .addCase(fetchRoomFacilityItems.fulfilled, (state, action) => {
        state.roomFacilityItems = action.payload;
        state.roomFacilityItemsStatus = "succeeded";
      })
      .addCase(fetchRoomFacilityItems.rejected, (state, action) => {
        state.roomFacilityItemsStatus = "failed";
        state.roomFacilityItemsError =
          action.error.message ?? "Failed to load facility items";
      });
  },
});



export const {
  setRoomContent,
  setRoomFacilityCategories,
  setRoomContentLoading,
  setRoomContentError,
  clearRoomContent,
  setRoomTypes,
  setRoomFacilityItems,
} = roomContentSlice.actions;

export type { RoomContentState , RoomType, RoomFacilityItem };

export default roomContentSlice.reducer;