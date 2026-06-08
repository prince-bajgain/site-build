import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  getGalleries,
  getGalleriesByCategory,
  getGalleryCategories,
  getGalleryCategoryBySlug,
} from "@/services/public/gallery.api";
import type { Gallery, GalleryCategory } from "@/schema/public/gallery";

type Status = "idle" | "loading" | "succeeded" | "failed";

type GalleryContentState = {
  galleries: Gallery[];
  categories: GalleryCategory[];

  galleriesStatus: Status;
  categoriesStatus: Status;

  error: string | null;
};

const initialState: GalleryContentState = {
  galleries: [],
  categories: [],

  galleriesStatus: "idle",
  categoriesStatus: "idle",

  error: null,
};

export const fetchGalleries = createAsyncThunk(
  "gallery/fetchGalleries",
  async () => {
    const res = await getGalleries();
    console.log("galleries from thunk:", res?.results);
    return res?.results ?? [];
  }
);

export const fetchGalleryCategories = createAsyncThunk(
  "gallery/fetchGalleryCategories",
  async () => {
    const res = await getGalleryCategories();
    return res ?? [];
  }
);

export const fetchGalleriesByCategory = createAsyncThunk(
  "gallery/fetchGalleriesByCategory",
  async (slug: string) => {
    const res = await getGalleriesByCategory(slug);
    return res?.data?.data ?? res?.data ?? [];
  }
);

export const fetchGalleryCategoryBySlug = createAsyncThunk(
  "gallery/fetchGalleryCategoryBySlug",
  async (slug: string) => {
    const res = await getGalleryCategoryBySlug(slug);
    return res;
  }
);

const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {
    clearGalleries: () => initialState,
    setGalleries: (state, action: PayloadAction<Gallery[]>) => {
      state.galleries = action.payload;
    },
    setGalleriesStatus: (state, action: PayloadAction<Status>) => {
      state.galleriesStatus = action.payload;
    },
    setGalleriesError: (state, action: PayloadAction<string>) => {
      state.galleriesStatus = "failed";
      state.error = action.payload;
    },
    setCategories: (state, action: PayloadAction<GalleryCategory[]>) => {
      state.categories = action.payload;
    },
    setCategoriesStatus: (state, action: PayloadAction<Status>) => {
      state.categoriesStatus = action.payload;
    },
    setCategoriesError: (state, action: PayloadAction<string>) => {
      state.categoriesStatus = "failed";
      state.error = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGalleries.pending, (state) => {
        state.galleriesStatus = "loading";
      })
      .addCase(fetchGalleries.fulfilled, (state, action) => {
        state.galleries = action.payload;
        state.galleriesStatus = "succeeded";
      })
      .addCase(fetchGalleries.rejected, (state, action) => {
        state.galleriesStatus = "failed";
        state.error = action.error.message ?? "Failed to load galleries";
      });

    builder
      .addCase(fetchGalleryCategories.pending, (state) => {
        state.categoriesStatus = "loading";
      })
      .addCase(fetchGalleryCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.categoriesStatus = "succeeded";
      })
      .addCase(fetchGalleryCategories.rejected, (state, action) => {
        state.categoriesStatus = "failed";
        state.error = action.error.message ?? "Failed to load categories";
      });

    builder
      .addCase(fetchGalleriesByCategory.pending, (state) => {
        state.galleriesStatus = "loading";
      })
      .addCase(fetchGalleriesByCategory.fulfilled, (state, action) => {
        state.galleries = action.payload;
        state.galleriesStatus = "succeeded";
      })
      .addCase(fetchGalleriesByCategory.rejected, (state, action) => {
        state.galleriesStatus = "failed";
        state.error = action.error.message ?? "Failed to load galleries by category";
      });

    builder
      .addCase(fetchGalleryCategoryBySlug.pending, (state) => {
        state.categoriesStatus = "loading";
      })
      .addCase(fetchGalleryCategoryBySlug.fulfilled, (state, action) => {
        state.categories = Array.isArray(action.payload)
          ? action.payload
          : [action.payload];
        state.categoriesStatus = "succeeded";
      })
      .addCase(fetchGalleryCategoryBySlug.rejected, (state, action) => {
        state.categoriesStatus = "failed";
        state.error = action.error.message ?? "Failed to load category by slug";
      });
  },
});

export const { clearGalleries } = gallerySlice.actions;

// Selectors for template components
export const selectGalleries = (state: { gallery: GalleryContentState }) => state.gallery.galleries;
export const selectCategories = (state: { gallery: GalleryContentState }) => state.gallery.categories;
export const selectGalleryStatus = (state: { gallery: GalleryContentState }) => state.gallery.galleriesStatus;
export const selectCategoriesStatus = (state: { gallery: GalleryContentState }) => state.gallery.categoriesStatus;
export const selectGalleryError = (state: { gallery: GalleryContentState }) => state.gallery.error;

export type { Gallery, GalleryCategory, GalleryContentState };

export default gallerySlice.reducer;
