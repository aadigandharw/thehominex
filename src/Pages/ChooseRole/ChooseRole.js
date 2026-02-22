import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Hammer,
  Moon,
  HardHat,
} from "lucide-react";
import "./ChooseRole.css";
import { RoleContext } from "../../context/RoleContext";
import { setUserRole, updateUserRole } from "../../Service/Service"; // ✅ import APIs

const roles = [
  // { id: "homeowner", label: "Homeowner", desc: "Generate layouts, hire workers & manage your dream home.", icon: <Home size={36} className="role-icon" /> },
  { id: "contractor", label: "Contractor", desc: "Manage contracts, projects & connect with homeowners.", icon: <Hammer size={36} className="role-icon" /> },
  { id: "labour/mistri", label: "Labour / Mistri", desc: "Find work opportunities & manage daily tasks.", icon: <HardHat size={36} className="role-icon" /> },
  // { id: "dreamer", label: "Dreamer", desc: "Imagine, explore & enjoy the HomeSpace world without limits.", icon: <Moon size={36} className="role-icon" /> },
  // { id: "shopkeeper", label: "Shopkeeper", desc: "Sell construction materials directly to homeowners.", icon: <ShoppingBag size={36} className="role-icon" /> },
  // { id: "painter", label: "Painter", desc: "Get painting jobs & connect with clients easily.", icon: <Paintbrush size={36} className="role-icon" /> },
  // { id: "electrician", label: "Electrician", desc: "Offer electrical services & grow your network.", icon: <Zap size={36} className="role-icon" /> },
];

const ChooseRole = () => {
  const navigate = useNavigate();
  const { role, setRole } = useContext(RoleContext);
  const [currentRole, setCurrentRole] = useState(localStorage.getItem("userRole") || "");

  useEffect(() => {
    setCurrentRole(localStorage.getItem("userRole") || "");
  }, []);

  const handleRoleSelect = async (selectedRole) => {
    if (!selectedRole) return;

    setRole(selectedRole);
    localStorage.setItem("userRole", selectedRole);
    localStorage.setItem("hominexRoleChosen", "true");

    try {
      if (!currentRole) {
        // ✅ First-time set
        await setUserRole(selectedRole);
      } else if (currentRole !== selectedRole) {
        // ✅ Update existing role
        await updateUserRole(selectedRole); // PUT request backend
      }
      setCurrentRole(selectedRole);
    } catch (err) {
      console.error("Role set/update failed:", err);
    }

    navigate("/dashboard-router"); // ✅ redirect after set/update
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
          <div
            key={r.id}
            className={`role-card ${currentRole === r.id ? "selected-role" : ""}`}
            onClick={() => handleRoleSelect(r.id)}
          >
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
