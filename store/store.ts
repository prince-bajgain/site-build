import storage from "redux-persist/lib/storage";
import { setupListeners } from "@reduxjs/toolkit/query";
import authentication from "./features/authentication-slice";
import websiteContent from "./features/website-content-slice";
import contact from "./features/template/contact-slice";
import gallery from "./features/template/gallery-slice";
import facilities from "./features/template/facilities-slice";
import { persistStore, persistReducer } from "redux-persist";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import currentOrganization from "./features/current-organization-slice";
import restaurantMenuSlice from "./features/template/menu-resturant-slice";
import planPolicySlice from "./features/template/plan-policy-slice";
import termsAndConditionsSlice from "./features/template/terms-conditions-slice";
import aboutContentSlice from "./features/template/about-content-slice";
import roomContentSlice from "./features/template/room-content-slice";

const authPersistConfig = {
  key: "authentication",
  storage,
};

const orgPersistConfig = {
  key: "currentOrg",
  storage,
}

const rootReducer = combineReducers({
  authentication: persistReducer(authPersistConfig, authentication),
  currentOrganization: persistReducer(orgPersistConfig, currentOrganization),
  websiteContent,
  contact,
  gallery,
  restaurantMenuSlice,
  facilities,
  planPolicySlice,
  termsAndConditionsSlice,
  aboutContentSlice,
  roomContentSlice,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
