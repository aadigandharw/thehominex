import React from "react";
import { FaRulerCombined, FaCubes, FaLayerGroup, FaDollarSign, FaUserTie, FaAngleDoubleUp } from "react-icons/fa";

const CalculatorSidebar = ({ selectedTool, setSelectedTool }) => {
  const tools = [
    { name: "Area", icon: <FaRulerCombined /> },
    { name: "Volume", icon: <FaCubes /> },
    { name: "Material", icon: <FaLayerGroup /> },
    { name: "Cost", icon: <FaDollarSign /> },
    { name: "Labour", icon: <FaUserTie /> },
    { name: "Trig", icon: <FaAngleDoubleUp /> },
  ];

  return (
    <div className="calculator-sidebar">
      {tools.map((tool) => (
        <button
          key={tool.name}
          className={`sidebar-btn ${selectedTool === tool.name ? "active" : ""}`}
          onClick={() => setSelectedTool(tool.name)}
        >
          {tool.icon}
          <span>{tool.name}</span>
        </button>
      ))}
    </div>
  );
};

export default CalculatorSidebar;
