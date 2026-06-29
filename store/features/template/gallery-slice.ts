import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  getGalleries,
  getGalleriesByCategory,
  getGalleryCategories,
  getGalleryCategoryBySlug,
} from "@/services/public/gallery.api";

import type {
  Gallery,
  GalleryCategory,
} from "@/schema/public/gallery";

type Status = "idle" | "loading" | "succeeded" | "failed";

export interface GalleryContentState {
  galleries: Gallery[];
  categories: GalleryCategory[];

  currentPage: number;
  totalPages: number;
  count: number;
  nextPage: string | null;
  previousPage: string | null;

  galleriesStatus: Status;
  categoriesStatus: Status;

  error: string | null;
}

const initialState: GalleryContentState = {
  galleries: [],
  categories: [],

  currentPage: 1,
  totalPages: 1,
  count: 0,
  nextPage: null,
  previousPage: null,

  galleriesStatus: "idle",
  categoriesStatus: "idle",

  error: null,
};


export const fetchGalleries = createAsyncThunk(
  "gallery/fetchGalleries",
  async (page: number = 1) => {
    return await getGalleries(page);
  }
);

export const fetchGalleryCategories = createAsyncThunk(
  "gallery/fetchGalleryCategories",
  async () => {
    return await getGalleryCategories();
  }
);

export const fetchGalleriesByCategory = createAsyncThunk(
  "gallery/fetchGalleriesByCategory",
  async ({
    slug,
    page = 1,
  }: {
    slug: string;
    page?: number;
  }) => {
    return await getGalleriesByCategory(slug, page);
  }
);

export const fetchGalleryCategoryBySlug = createAsyncThunk(
  "gallery/fetchGalleryCategoryBySlug",
  async (slug: string) => {
    return await getGalleryCategoryBySlug(slug);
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

    setCategories: (state, action: PayloadAction<GalleryCategory[]>) => {
      state.categories = action.payload;
    },

    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },

    setTotalPages: (state, action: PayloadAction<number>) => {
      state.totalPages = action.payload;
    },

    setGalleryError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.galleriesStatus = "failed";
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchGalleries.pending, (state) => {
        state.galleriesStatus = "loading";
      })

      .addCase(fetchGalleries.fulfilled, (state, action) => {
        const payload = action.payload;

        const pagination = payload.data ?? payload;

        state.galleries = pagination.results ?? [];

        state.currentPage = pagination.current_page ?? 1;
        state.totalPages = pagination.total_pages ?? 1;
        state.count = pagination.count ?? 0;
        state.nextPage = pagination.next_page ?? null;
        state.previousPage = pagination.previous_page ?? null;

        state.galleriesStatus = "succeeded";
      })

      .addCase(fetchGalleries.rejected, (state, action) => {
        state.galleriesStatus = "failed";
        state.error =
          action.error.message ?? "Failed to fetch galleries";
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
        state.error =
          action.error.message ?? "Failed to fetch categories";
      });


    builder
      .addCase(fetchGalleriesByCategory.pending, (state) => {
        state.galleriesStatus = "loading";
      })

      .addCase(fetchGalleriesByCategory.fulfilled, (state, action) => {
        state.galleries = action.payload.data.data;

        state.currentPage =
          action.payload.data.current_page ?? 1;

        state.totalPages =
          action.payload.data.total_pages ?? 1;

        state.count = action.payload.data.count;

        state.nextPage =
          action.payload.data.next_page ?? null;

        state.previousPage =
          action.payload.data.previous_page ?? null;

        state.galleriesStatus = "succeeded";
      })

      .addCase(fetchGalleriesByCategory.rejected, (state, action) => {
        state.galleriesStatus = "failed";
        state.error =
          action.error.message ??
          "Failed to fetch galleries by category";
      });


    builder
      .addCase(fetchGalleryCategoryBySlug.pending, (state) => {
        state.categoriesStatus = "loading";
      })

      .addCase(fetchGalleryCategoryBySlug.fulfilled, (state, action) => {
        state.categories = [action.payload];
        state.categoriesStatus = "succeeded";
      })

      .addCase(fetchGalleryCategoryBySlug.rejected, (state, action) => {
        state.categoriesStatus = "failed";
        state.error =
          action.error.message ??
          "Failed to fetch gallery category";
      });
  },
});

export const {
  clearGalleries,
  setGalleries,
  setCategories,
  setCurrentPage,
  setTotalPages,
  setGalleryError,
} = gallerySlice.actions;


export const selectGalleries = (
  state: { gallery: GalleryContentState }
) => state.gallery.galleries;

export const selectCategories = (
  state: { gallery: GalleryContentState }
) => state.gallery.categories;

export const selectGalleryStatus = (
  state: { gallery: GalleryContentState }
) => state.gallery.galleriesStatus;

export const selectCategoriesStatus = (
  state: { gallery: GalleryContentState }
) => state.gallery.categoriesStatus;

export const selectGalleryError = (
  state: { gallery: GalleryContentState }
) => state.gallery.error;

export const selectGalleryCurrentPage = (
  state: { gallery: GalleryContentState }
) => state.gallery.currentPage;

export const selectGalleryTotalPages = (
  state: { gallery: GalleryContentState }
) => state.gallery.totalPages;

export const selectGalleryCount = (
  state: { gallery: GalleryContentState }
) => state.gallery.count;

export const selectGalleryNextPage = (
  state: { gallery: GalleryContentState }
) => state.gallery.nextPage;

export const selectGalleryPreviousPage = (
  state: { gallery: GalleryContentState }
) => state.gallery.previousPage;

export default gallerySlice.reducer;