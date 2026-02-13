import React, { useContext, useEffect } from "react";
import { RoleContext } from "../../context/RoleContext";
import { useNavigate } from "react-router-dom";

import HomeOwnerDashboard from "../Dashboard/HomeOwnerDashboard";
import ContractorDashboard from "../Dashboard/ContractorDashboard";
import ShopkeeperDashboard from "../Dashboard/ShopkeeperDashboard";
import PainterDashboard from "../Dashboard/PainterDashboard";
import ElectricianDashboard from "../Dashboard/ElectricianDashboard";
import LabourDashboard from "../Dashboard/LabourDashboard";
import DreamerDashboard from "../Dashboard/DreamerDashboard";

const DashboardRouter = () => {
  const { role, setRole } = useContext(RoleContext);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Check localStorage if role not in context
    const storedRole = localStorage.getItem("userRole");
    const roleChosen = localStorage.getItem("hominexRoleChosen");

    if (!role && storedRole && roleChosen === "true") {
      setRole(storedRole); // restore role into context
    } 
    else if (!storedRole || roleChosen !== "true") {
      // ✅ Redirect only if user hasn't selected a role yet
      navigate("/choose-role");
    }
  }, [role, setRole, navigate]);

  // Wait until role is restored or redirect happens
  if (!role) return null;

  // ✅ Render dashboard based on role
  switch (role.toLowerCase()) {
    case "homeowner":
      return <HomeOwnerDashboard />;
    case "contractor":
      return <ContractorDashboard />;
    case "shopkeeper":
      return <ShopkeeperDashboard />;
    case "painter":
      return <PainterDashboard />;
    case "electrician":
      return <ElectricianDashboard />;
    case "labour/mistri":
      return <LabourDashboard />;
    case "dreamer":
      return <DreamerDashboard/>
    default:
      return <div>⚠️ Role not found!</div>;
  }
};

export default DashboardRouter;
