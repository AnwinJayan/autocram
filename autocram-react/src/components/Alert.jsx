import React from "react";
import { useAlert } from "../context/AlertContext";

const Alert = () => {
  const { alert } = useAlert();

  if (!alert) return null;

  return (
    <div
      className={`fixed bottom-4 right-4 p-4 rounded-md text-white shadow-lg transition-opacity duration-300 ${
        alert.type === "success" ? "bg-green-500" : "bg-red-500"
      }`}
      style={{ opacity: alert ? 1 : 0 }}
    >
      {alert.message}
    </div>
  );
};

export default Alert;
