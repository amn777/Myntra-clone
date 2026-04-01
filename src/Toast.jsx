import React, { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({ message: "", show: false });

  const showToast = useCallback((message) => {
    setToast({ message, show: true });
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(
      () => setToast({ message: "", show: false }),
      2200
    );
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.message}</div>
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
