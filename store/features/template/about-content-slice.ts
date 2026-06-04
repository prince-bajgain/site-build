import { getAboutUs } from "@/services/public/about.api";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

type AboutUs = {
  id: number;
  created_at: string;
  updated_at: string;

  banner_img: string;
  banner_title: string;

  title1: string;
  title2: string | null;

  section_img: string | null;

  team_member_counts: number ;
  year_of_establishment: number ;
  happy_guests_count: number ;
  awards_count: number ;
};

type AboutContentState = {
    aboutUs: AboutUs | null;
    loading: boolean;
    error: string | null;
};

const initialState: AboutContentState = {
    aboutUs: null,
    loading: false,
    error: null,
};

export const fetchAboutContent = createAsyncThunk(
    "aboutContent/fetchAboutContent",
    async () => {
       const res= await getAboutUs();
       return res;
    },
);

const normalizeAboutContentPayload = (payload: any) => {
    if (
        payload &&
        typeof payload === "object" &&
        payload.data &&
        typeof payload.data === "object" &&
        "header_and_hero" in payload.data
    ) {
        return payload.data;
    }
    return payload;
};

const aboutContentSlice = createSlice({
    name: "aboutContent",
    initialState,
    reducers: {
        setAboutContent: (state, action: PayloadAction<AboutUs>) => {
            state.aboutUs = action.payload;
            state.loading = false;
            state.error = null;
        },
        setAboutContentLoading: (state) => {
            state.loading = true;
            state.error = null;
        },
        setAboutContentError: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
        clearAboutContent: () => ({
            ...initialState,
        }),
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAboutContent.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAboutContent.fulfilled, (state, action) => {
                const responsePayload = normalizeAboutContentPayload(action.payload);
                state.aboutUs = responsePayload.aboutUs;
                state.loading = false;
                state.error = null;
            })
            .addCase(fetchAboutContent.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to load about content";
            });
    },
});

export const {
    setAboutContent,
    setAboutContentLoading,
    setAboutContentError,
    clearAboutContent,
} = aboutContentSlice.actions;

export type {
    AboutUs,
    AboutContentState,

};

export default aboutContentSlice.reducer;