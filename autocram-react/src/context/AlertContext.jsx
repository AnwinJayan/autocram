import React, { createContext, useContext, useState } from "react";

// Create Alert Context
const AlertContext = createContext();

// Hook to access alert context
export const useAlert = () => {
  return useContext(AlertContext);
};

// AlertProvider component to provide context to the app
export const AlertProvider = ({ children }) => {
  const [alert, setAlert] = useState(null);

  // Function to show alert
  const showAlert = (message, type = "success") => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000); // Hide after 3 seconds
  };

  return (
    <AlertContext.Provider value={{ alert, showAlert }}>
      {children}
    </AlertContext.Provider>
  );
};
