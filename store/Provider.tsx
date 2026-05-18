"use client";

import { Provider } from "react-redux";
import { persistor, store } from "./store";
import { Toaster } from "@/components/ui/sonner";
import { PersistGate } from "redux-persist/integration/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
        <Toaster richColors />
      </PersistGate>
    </Provider>
  );
}
