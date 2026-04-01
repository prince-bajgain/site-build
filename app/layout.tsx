'use client';

import { Poppins, Inter } from 'next/font/google';
import { ReactNode } from 'react';
import Script from 'next/script';
// import { Toaster } from '@/components/ui/sonner';
import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
import store from '@/store';
import ClientBody from './clientBody';
import './globals.css';
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900']
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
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
        {/* <Toaster /> */}

      </body>


    </html>
  );
}
