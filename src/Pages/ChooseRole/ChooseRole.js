import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Hammer,
  // ShoppingBag,
  // Paintbrush,
  // Zap,
  // Star,
  Moon,
  HardHat,
} from "lucide-react";
import "./ChooseRole.css";
import { RoleContext } from "../../context/RoleContext";

const roles = [
  { id: "homeowner", label: "Homeowner", desc: "Generate layouts, hire workers & manage your dream home.", icon: <Home size={36} className="role-icon" /> },
  { id: "contractor", label: "Contractor", desc: "Manage contracts, projects & connect with homeowners.", icon: <Hammer size={36} className="role-icon" /> },
  // { id: "shopkeeper", label: "Shopkeeper", desc: "Sell construction materials directly to homeowners.", icon: <ShoppingBag size={36} className="role-icon" /> },
  // { id: "painter", label: "Painter", desc: "Get painting jobs & connect with clients easily.", icon: <Paintbrush size={36} className="role-icon" /> },
  // { id: "electrician", label: "Electrician", desc: "Offer electrical services & grow your network.", icon: <Zap size={36} className="role-icon" /> },
  { id: "labour", label: "Labour / Mistri", desc: "Find work opportunities & manage daily tasks.", icon: <HardHat size={36} className="role-icon" /> },
  { id: "dreamer", label: "Dreamer", desc: "Imagine, explore & enjoy the HomeSpace world without limits.", icon: <Moon size={36} className="role-icon" /> },

];

const ChooseRole = () => {
  const navigate = useNavigate();
  const { setRole } = useContext(RoleContext);

  const handleRoleSelect = (role) => {
    if (!role) return;
    setRole(role);
    localStorage.setItem("userRole", role); // ✅ persist
    localStorage.setItem("hominexRoleChosen", "true");
    navigate("/dashboard-router"); // ✅ single dashboard entry
  };

  return (
    <div className="choose-role-container">
      <div className="choose-role-header">
        <h2 className="choose-role-title">Choose Your Role</h2>
        <p className="choose-role-subtitle">
          Select your role to continue. Your personalized Hominex dashboard will
          be tailored just for you.
        </p>
      </div>

      <div className="role-grid">
        {roles.map((r) => (
          <div key={r.id} className="role-card" onClick={() => handleRoleSelect(r.id)}>
            {r.icon}
            <h3 className="role-title">{r.label}</h3>
            <p className="role-desc">{r.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChooseRole;
