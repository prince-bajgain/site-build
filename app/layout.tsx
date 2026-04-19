'use client';

import { Manrope, Playfair_Display, Cormorant_Garamond } from 'next/font/google';
import { ReactNode } from 'react';
import Script from 'next/script';
import { Toaster } from '@/components/ui/sonner';
import { AppToaster } from '@/components/common/toaster';
import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
import store from '@/store';
import ClientBody from './clientBody';
import QueryProvider from '@/components/common/QueryProvider';
import './globals.css';
import { cn } from "@/lib/utils";

const manrope = Manrope({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
});

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", manrope.variable, playfair.variable, cormorant.variable)}>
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
          <QueryProvider>
            <ClientBody>{children}</ClientBody>
          </QueryProvider>
          {/* </PersistGate> */}
        </Provider>
        <Toaster position="top-center" />
        <AppToaster />
      </body>
    </html>
  );
}
