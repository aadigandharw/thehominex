// src/context/RoleContext.js
import React, { createContext, useState, useEffect } from "react";

// Context create
export const RoleContext = createContext();

export const RoleProvider = ({ children }) => {
  const [role, setRoleState] = useState(null);

  // Refresh hone par role wapas laane ke liye
  useEffect(() => {
    const savedRole = localStorage.getItem("userRole");
    if (savedRole) {
      setRoleState(savedRole);
    }
  }, []);

  // Custom setter jo localStorage me bhi save kare
  const setRole = (newRole) => {
    setRoleState(newRole);
    if (newRole) {
      localStorage.setItem("userRole", newRole);
    } else {
      localStorage.removeItem("userRole"); // logout ya role clear hone par
    }
  };

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};
