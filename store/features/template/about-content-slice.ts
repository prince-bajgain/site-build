

import { getAboutUs } from "@/services/public/about.api";
import {
    createAsyncThunk,
    createSlice,
    type PayloadAction,
} from "@reduxjs/toolkit";
import type { AboutUs } from "@/schema/public/about";

type AboutContentState = {
    aboutUs: AboutUs | null;
    aboutStatus:
    | "idle"
    | "loading"
    | "succeeded"
    | "failed";
    

    error: string | null;

};

const initialState: AboutContentState = {
    aboutUs: null,
    aboutStatus: 'idle',
    error: null

};

// API action
export const fetchAboutContent = createAsyncThunk(
    "aboutContent/fetchAboutContent",
    async () => {
        const res = await getAboutUs();
        return res;
    },
);

//slice
const aboutContentSlice = createSlice({
    name: "aboutContent",
    initialState,
    reducers: {
        setAboutContent: (state, action: PayloadAction<AboutUs>) => {
            state.aboutUs = action.payload;
            state.aboutStatus = "succeeded";
        },
        setAboutContentLoading: (state) => {
            state.aboutStatus = "loading";
        },
        setAboutContentError: (state, action: PayloadAction<string>) => {
            state.aboutStatus = "failed";
            state.error = action.payload;
        },
        clearAboutContent: () => ({
            ...initialState,
        }),
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAboutContent.pending, (state) => {
                state.aboutStatus = "loading";
            })
            .addCase(fetchAboutContent.fulfilled, (state, action) => {
                state.aboutUs = action.payload;
                state.aboutStatus = "succeeded";
            })
            .addCase(fetchAboutContent.rejected, (state, action) => {
                state.aboutStatus = "failed";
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

export type {AboutUs, AboutContentState} 

export default aboutContentSlice.reducer;