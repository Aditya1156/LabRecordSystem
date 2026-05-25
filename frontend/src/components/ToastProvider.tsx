import React, { createContext, useContext, ReactNode } from 'react';
import toast, { Toaster, ToastOptions } from 'react-hot-toast';

interface ToastContextType {
  success: (message: string) => void;
  error: (message: string) => void;
  loading: (message: string) => string;
  dismiss: (id?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

const toastOptions: ToastOptions = {
  position: 'top-right',
  duration: 4000,
  style: {
    background: '#363636',
    color: '#fff',
  },
};

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const success = (message: string) => toast.success(message, toastOptions);
  const error = (message: string) => toast.error(message, toastOptions);
  const loading = (message: string) => toast.loading(message, toastOptions);
  const dismiss = (id?: string) => toast.dismiss(id);

  return (
    <ToastContext.Provider value={{ success, error, loading, dismiss }}>
      <Toaster />
      {children}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
