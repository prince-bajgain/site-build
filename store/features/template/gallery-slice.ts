import { getGalleries, getGalleriesByCategory, getGalleryCategories, getGalleryCategoryBySlug } from "@/services/public/gallery.api";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

// Gallery
 type Gallery = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  image: string;
  category: number;
};

// Paginated Gallery Results
 type GalleryResults = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Gallery[];
};

// Gallery Response
 type GalleryResponse = {
  status: string;
  message: string;
  data: GalleryResults;
};

// Gallery By Category Data
 type GalleryByCategoryData = {
  count: number;
  total_pages?: number;
  current_page?: number;
  next_page?: string | null;
  previous_page?: string | null;
  data: Gallery[];
};

// Gallery Category
 type GalleryCategory = {
  id: number;
  created_at: string;
  updated_at: string;
  name: string;
  slug: string;
  data: Gallery[];
};

// Gallery Category List
 type GalleryCategoryList = GalleryCategory[];

// Gallery State
 type GalleryState = {
  galleries: Gallery[];
  categories: GalleryCategoryList;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

// Initial State
const initialState: GalleryState = {
  galleries: [],
  categories: [],
  status: "idle",
  error: null,
};

// Thunks (GET all galleries)
export const fetchGalleries = createAsyncThunk(
  "gallery/fetchGalleries",
  async () => {
    return await getGalleries();
  }
);

// Get Gallery Category
export const fetchGalleryCategories = createAsyncThunk(
  "gallery/fetchGalleryCategories",
  async () => {
    const response = await getGalleryCategories();
    return response;
  }
);


// Get Galleries by Category
export const fetchGalleriesByCategory = createAsyncThunk(
  "gallery/fetchGalleriesByCategory",
  async (slug: string) => {
    const response = await getGalleriesByCategory(slug);
    return response;
  }
);

//Get Gallery Category by slug
export const fetchGalleryCategoryBySlug = createAsyncThunk(
  "gallery/fetchGalleryCategoryBySlug",
  async (slug: string) => {
    const response = await getGalleryCategoryBySlug(slug);
    return response;
  }
);


const normalizeGalleryPayload = (payload: any) => {
  if (
    payload &&
    typeof payload === "object" &&
    payload.data &&
    typeof payload.data === "object" &&
    "Gallery" in payload.data
  ) {
    return payload.data;
  }
  return payload;
};


const gallerySlice = createSlice({
  name: "gallery",
  initialState,
  reducers: {
    setGalleries: (state, action: PayloadAction<Gallery[] | any>) => {
      const responsePayload = normalizeGalleryPayload(action.payload);
      state.galleries = Array.isArray(responsePayload) ? responsePayload : (responsePayload.results || responsePayload.galleries || []);
      state.status = "succeeded";
      state.error = null;
    },
    setGalleryCategories: (state, action: PayloadAction<GalleryCategory[] | any>) => {
      const responsePayload = normalizeGalleryPayload(action.payload);
      state.categories = Array.isArray(responsePayload) ? responsePayload : (responsePayload.categories || responsePayload.results || []);
      state.status = "succeeded";
      state.error = null;
    },
    clearGalleries: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGalleries.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchGalleries.fulfilled, (state, action) => {
        state.galleries = action.payload.results;
        state.status = "succeeded";
      })
      .addCase(fetchGalleries.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load galleries";
      })
      .addCase(fetchGalleryCategories.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchGalleryCategories.fulfilled, (state, action) => {
        const responsePayload = normalizeGalleryPayload(action.payload);
        state.categories = Array.isArray(responsePayload) ? responsePayload : (responsePayload.categories || responsePayload.results || []);
        state.status = "succeeded";
      })
      .addCase(fetchGalleryCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load gallery categories";
      })
      .addCase(fetchGalleriesByCategory.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchGalleriesByCategory.fulfilled, (state, action) => {
        state.galleries = action.payload.data.data;
        state.status = "succeeded";
      })
      .addCase(fetchGalleriesByCategory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load galleries by category";
      })
      .addCase(fetchGalleryCategoryBySlug.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchGalleryCategoryBySlug.fulfilled, (state, action) => {
        const responsePayload = normalizeGalleryPayload(action.payload);
        if (responsePayload && typeof responsePayload === "object" && "id" in responsePayload) {
          state.categories = [responsePayload];
        } else {
          state.categories = Array.isArray(responsePayload) ? responsePayload : [];
        }
        state.status = "succeeded";
      })
      .addCase(fetchGalleryCategoryBySlug.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load gallery category by slug";
      });
  },
});

export const { setGalleries, setGalleryCategories, clearGalleries } = gallerySlice.actions;

export const selectGalleries = (state: { gallery: GalleryState }) => state.gallery.galleries;
export const selectCategories = (state: { gallery: GalleryState }) => state.gallery.categories;
export const selectGalleryStatus = (state: { gallery: GalleryState }) => state.gallery.status;
export const selectGalleryError = (state: { gallery: GalleryState }) => state.gallery.error;

export type { Gallery, GalleryCategory, GalleryResponse, GalleryCategoryList, GalleryState, };

export default gallerySlice.reducer;




//   initialState,
//   reducers: {
//     setGalleries: (state, action: PayloadAction<Gallery[]>) => {
//       state.galleries = action.payload;
//     },
//     setGalleryCategories: (state, action: PayloadAction<GalleryCategoryList>) => {
//       state.categories = action.payload;
//     },
//     clearGalleries: () => initialState,
//   },
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchGalleries.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(fetchGalleries.fulfilled, (state, action) => {
//         state.galleries = action.payload.results;
//         state.status = "succeeded";
//       })
//       .addCase(fetchGalleries.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.error.message ?? "Failed to load galleries";
//       })
//       .addCase(fetchGalleryCategories.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(fetchGalleryCategories.fulfilled, (state, action) => {
//         state.categories = action.payload.;
//         state.status = "succeeded";
//       })
//       .addCase(fetchGalleryCategories.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.error.message ?? "Failed to load gallery categories";
//       })
//       .addCase(fetchGalleriesByCategory.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(fetchGalleriesByCategory.fulfilled, (state, action) => {
//         state.galleries = action.payload.data.data;
//         state.status = "succeeded";
//       })
//       .addCase(fetchGalleriesByCategory.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.error.message ?? "Failed to load galleries by category";
//       })
//       .addCase(fetchGalleryCategoryBySlug.pending, (state) => {
//         state.status = "loading";
//         state.error = null;
//       })
//       .addCase(fetchGalleryCategoryBySlug.fulfilled, (state, action) => {
//         state.categories = action.payload.data;
//         state.status = "succeeded";
//       })
//       .addCase(fetchGalleryCategoryBySlug.rejected, (state, action) => {
//         state.status = "failed";
//         state.error = action.error.message ?? "Failed to load gallery category by slug";
//       });
//   },
// });


