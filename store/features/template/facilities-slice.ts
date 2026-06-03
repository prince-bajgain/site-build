import { getFacilities } from "@/services/client/website-builder/facilities.api";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

type Facility = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  image: string;
  is_visible: boolean;
}

type FacilitiesState = {
  facilities: Facility[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: FacilitiesState = {
  facilities: [],
  status: "idle",
  error: null,
};

export const fetchFacilities = createAsyncThunk(
  "facilities/fetchFacilities",
  async () => {
    const response = await getFacilities();
    return response;
  }
);

const normalizePayload = (payload: any) => {
  if (
    payload &&
    typeof payload === "object" &&
    payload.data &&
    typeof payload.data === "object" &&
    "facilities" in payload.data
  ) {
    return payload.data;
  }
  return payload;
};

const facilitiesSlice = createSlice({
  name: "facilities",
  initialState,
  reducers: {
    setFacilities: (
      state,
      action:
        | PayloadAction<Omit<FacilitiesState, "status" | "error">>
        | any,
    ) => {
      const responsePayload = normalizePayload(action.payload);
      state.facilities = responsePayload.facilities;
      state.status = "succeeded";
      state.error = null;
    },
    setWebsiteContentLoading: (state) => {
      state.status = "loading";
      state.error = null;
    },
    setWebsiteContentError: (state, action: PayloadAction<string>) => {
      state.status = "failed";
      state.error = action.payload;
    },
    clearWebsiteContent: () => ({
      ...initialState,
    }),
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFacilities.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchFacilities.fulfilled, (state, action) => {
        const responsePayload = normalizePayload(action.payload);
        state.facilities = responsePayload.facilities;
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(fetchFacilities.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load website content";
      });
  },
});

export const {
  setFacilities,
  setWebsiteContentLoading,
  setWebsiteContentError,
  clearWebsiteContent,
} = facilitiesSlice.actions;

export type {
  Facility,
  FacilitiesState,
};

export default facilitiesSlice.reducer;
