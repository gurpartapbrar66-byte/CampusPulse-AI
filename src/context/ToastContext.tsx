import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
  icon?: string;
}

interface ToastContextType {
  showToast: (message: string, type?: Toast['type'], icon?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: Toast['type'] = 'success', icon?: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type, icon }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const typeStyles = {
    success: 'border-cp-green/30 bg-cp-green/10',
    info: 'border-cp-violet/30 bg-cp-violet/10',
    warning: 'border-cp-gold/30 bg-cp-gold/10',
  };

  const typeDots = {
    success: 'bg-cp-green',
    info: 'bg-cp-violet-bright',
    warning: 'bg-cp-gold',
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toast-container" aria-live="polite" aria-label="Notifications">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 80, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 80, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className={`glass rounded-2xl px-4 py-3 flex items-center gap-3 min-w-[240px] max-w-[320px] pointer-events-auto border ${typeStyles[toast.type]}`}
              style={{ backdropFilter: 'blur(20px)' }}
            >
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${typeDots[toast.type]}`} />
              <span className="text-sm font-body text-white/90">{toast.icon && `${toast.icon} `}{toast.message}</span>
              <button
                onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                className="ml-auto text-white/30 hover:text-white/70 transition-colors text-xs"
                aria-label="Dismiss"
              >
                ✕
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
