import storage from "redux-persist/lib/storage";
import { setupListeners } from "@reduxjs/toolkit/query";
import authentication from "./features/authentication-slice";
import websiteContent from "./features/website-content-slice";
import { persistStore, persistReducer } from "redux-persist";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import currentOrganization from "./features/current-organization-slice";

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
