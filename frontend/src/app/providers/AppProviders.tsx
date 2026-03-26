import type { PropsWithChildren } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Bounce, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from '@/features/auth/context/AuthProvider';

export const AppProviders = ({ children }: PropsWithChildren) => (
  <AuthProvider>
    <BrowserRouter>
      {children}
      <ToastContainer
        autoClose={3000}
        closeOnClick={false}
        draggable={false}
        hideProgressBar={false}
        newestOnTop
        pauseOnFocusLoss
        pauseOnHover
        position="top-right"
        theme="light"
        transition={Bounce}
      />
    </BrowserRouter>
  </AuthProvider>
);
