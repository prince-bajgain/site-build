import { Action, configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/auth.slice";
// import {
//   persistReducer,
//   persistStore,
//   FLUSH,
//   REHYDRATE,
//   PAUSE,
//   PERSIST,
//   PURGE,
//   REGISTER,
// } from "redux-persist";
// import { clientStorage } from "./client-storage";
//
// const persistConfig = {
//   key: "auth",
//   storage: clientStorage,
//   whitelist: ["user", "accessToken", "refreshToken"],
// };
//
// const persistedReducer = persistReducer(persistConfig, authReducer);

export const makeStore = () => {
  return configureStore({
    reducer: { 
      auth: authReducer 
    },
    // middleware: (getDefaultMiddleware) =>
    //   getDefaultMiddleware({
    //     serializableCheck: {
    //       ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
    //     },
    //   }),
    devTools: process.env.NODE_ENV !== "production",
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

const store = makeStore();
// export const persistor = persistStore(store);
export default store;
