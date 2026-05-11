'use client';

import { ReactNode } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { AppToaster } from '@/components/common/toaster';
import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
import store from '@/store';
import ClientBody from './clientBody';
import QueryProvider from '@/components/common/QueryProvider';
import './globals.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>

      <body
        suppressHydrationWarning
        className="antialiased font-sans"
      >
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