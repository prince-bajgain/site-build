import { getFacilitiesPage } from "@/services/public/facilities.api";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

/**
 * Types
 */
export type Facility = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  image: string;
  is_visible: boolean;
};

export type FacilitiesState = {
  facilities: Facility[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

/**
 * Initial State
 */
const initialState: FacilitiesState = {
  facilities: [],
  status: "idle",
  error: null,
};

/**
 * Async thunk
 */
export const fetchFacilities = createAsyncThunk<
  any,
  void,
  { rejectValue: string }
>("facilities/fetchFacilities", async (_, thunkAPI) => {
  try {
    return await getFacilitiesPage();
  } catch (error: any) {
    return thunkAPI.rejectWithValue(
      error?.message || "Failed to fetch facilities"
    );
  }
});

/**
 * Normalize API response
 */
const normalizeFacilities = (payload: any): Facility[] => {
  if (!payload) return [];

  if (Array.isArray(payload)) return payload;

  if (payload?.data?.facilities) return payload.data.facilities;

  if (payload?.facilities) return payload.facilities;

  return [];
};

/**
 * Slice
 */
const facilitiesSlice = createSlice({
  name: "facilities",
  initialState,
  reducers: {
    setFacilities: (state, action: PayloadAction<Facility[]>) => {
      state.facilities = action.payload;
      state.status = "succeeded";
      state.error = null;
    },

    setFacilitiesLoading: (state) => {
      state.status = "loading";
      state.error = null;
    },

    setFacilitiesError: (state, action: PayloadAction<string>) => {
      state.status = "failed";
      state.error = action.payload;
    },

    clearFacilities: () => initialState,
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchFacilities.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchFacilities.fulfilled, (state, action) => {
        state.facilities = normalizeFacilities(action.payload);
        state.status = "succeeded";
        state.error = null;
      })

      .addCase(fetchFacilities.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || action.error.message || "Failed to load facilities";
      });
  },
});

/**
 * Actions
 */
export const {
  setFacilities,
  setFacilitiesLoading,
  setFacilitiesError,
  clearFacilities,
} = facilitiesSlice.actions;

/**
 * Reducer
 */
export default facilitiesSlice.reducer;