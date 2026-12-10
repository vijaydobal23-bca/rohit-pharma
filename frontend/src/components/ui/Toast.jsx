import React, { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = "info", duration = 4000) => {
    const id = Date.now() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-md w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => {
          const typeStyles = {
            success: "bg-white border-emerald-200 text-slate-800 shadow-emerald-950/10",
            error: "bg-white border-rose-200 text-slate-800 shadow-rose-950/10",
            warning: "bg-white border-amber-200 text-slate-800 shadow-amber-950/10",
            info: "bg-white border-blue-200 text-slate-800 shadow-blue-950/10",
          };

          const iconWrap = {
            success: "bg-emerald-50 text-emerald-600",
            error: "bg-rose-50 text-rose-600",
            warning: "bg-amber-50 text-amber-600",
            info: "bg-blue-50 text-blue-600",
          };

          const iconMap = {
            success: <CheckCircle2 className="w-4 h-4 shrink-0" />,
            error: <XCircle className="w-4 h-4 shrink-0" />,
            warning: <AlertTriangle className="w-4 h-4 shrink-0" />,
            info: <Info className="w-4 h-4 shrink-0" />,
          };

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-center gap-3 p-3.5 rounded-2xl border shadow-xl transition-all duration-300 animate-slide-in ${
                typeStyles[toast.type] || typeStyles.info
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  iconWrap[toast.type] || iconWrap.info
                }`}
              >
                {iconMap[toast.type] || iconMap.info}
              </div>
              <div className="flex-1 text-xs font-semibold leading-snug">{toast.message}</div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    return {
      addToast: (msg) => console.log(msg),
      removeToast: () => {},
    };
  }
  return context;
};
