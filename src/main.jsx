import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import AOS from 'aos';
import 'aos/dist/aos.css';
import ReactLenis from 'lenis/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from 'react-hot-toast';
import { Provider as ReduxProvider } from 'react-redux';
import { RouterProvider } from 'react-router';
import { PersistGate as ReduxPersistGate } from 'redux-persist/integration/react';
import queryClient from './hook/query-client.hook';
import './index.css';
import { persistor, store } from './redux/store';
import router from './routes/router';

AOS.init({
  duration: 1000,
  once: true,
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ReactLenis root>
        <HelmetProvider>
          <ReduxProvider store={store}>
            <ReduxPersistGate loading={null} persistor={persistor}>
              <RouterProvider router={router} />
              <Toaster />
              <ReactQueryDevtools initialIsOpen={false} />
            </ReduxPersistGate>
          </ReduxProvider>
        </HelmetProvider>
      </ReactLenis>
    </QueryClientProvider>
  </StrictMode>
);
