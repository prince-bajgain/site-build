"use client";

import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ReactNode } from "react";

import { store, persistor } from "@/store/store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import ClientBody from "./clientBody";
import { Toaster } from "@/components/ui/sonner";
import { AppToaster } from "@/components/common/toaster";
import QueryProvider from "@/components/common/QueryProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* <link rel="icon" href="/favicon.ico" /> */}
      </head>

      <body
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable} ${inter.className} antialiased font-sans`}
      >
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <QueryProvider>
              <ClientBody>{children}</ClientBody>
            </QueryProvider>
          </PersistGate>
        </Provider>

        <Toaster position="top-center" />
        <AppToaster />
      </body>
    </html>
  );
}