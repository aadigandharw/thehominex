import React, { useContext, useEffect } from "react";
import { RoleContext } from "../../context/RoleContext";
import { useNavigate } from "react-router-dom";

import HomeOwnerDashboard from "../Dashboard/HomeOwnerDashboard";
import ContractorDashboard from "../Dashboard/ContractorDashboard";
import ShopkeeperDashboard from "../Dashboard/ShopkeeperDashboard";
import PainterDashboard from "../Dashboard/PainterDashboard";
import ElectricianDashboard from "../Dashboard/ElectricianDashboard";
import LabourDashboard from "../Dashboard/LabourDashboard";

const DashboardRouter = () => {
  const { role } = useContext(RoleContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!role) {
      navigate("/choose-role"); // ✅ redirect if no role
    }
  }, [role, navigate]);

  if (!role) return null; // loading until redirect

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
    case "labour":
      return <LabourDashboard />;
    default:
      return <div>Role not found!</div>;
  }
};

export default DashboardRouter;
