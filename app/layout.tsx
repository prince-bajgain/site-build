'use client';

import { Manrope } from 'next/font/google';
import { ReactNode } from 'react';
import Script from 'next/script';
import { Toaster } from '@/components/ui/sonner';
import { AppToaster } from '@/components/common/toaster';
import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
import store from '@/store';
import ClientBody from './clientBody';
import './globals.css';
import { cn } from "@/lib/utils";

const manrope = Manrope({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", manrope.variable)}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <Provider store={store}>
          {/* <PersistGate loading={null} persistor={persistor}> */}
          <ClientBody>{children}</ClientBody>
          {/* </PersistGate> */}
        </Provider>
        <Toaster position="top-center" />
        <AppToaster />
      </body>
    </html>
  );
}
