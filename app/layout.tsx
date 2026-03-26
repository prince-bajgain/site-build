'use client';

import { Poppins } from 'next/font/google';
import { ReactNode } from 'react';
import Script from 'next/script';
// import { Toaster } from '@/components/ui/sonner';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import store, { persistor } from '@/store';
import ClientBody from './clientBody';
import './globals.css';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900']
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ClientBody>{children}</ClientBody>
          </PersistGate>
        </Provider>
        {/* <Toaster /> */}

      </body>


    </html>
  );
}
