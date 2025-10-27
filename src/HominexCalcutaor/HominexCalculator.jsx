import React, { useState } from "react";
import "./HominexCalculator.css";
import CalculatorSidebar from "./CalculatorSidebar";
import AreaCalculator from "./AreaCalculator";
import VolumeCalculator from "./VolumeCalculator";
import MaterialCalculator from "./MaterialCalculator";
import CostCalculator from "./CostCalculator";
import LabourCalculator from "./LabourCalculator";
import TrigCalculator from "./TrigCalculator";
import AIFeatures from "./AIFutureSection";

const ContractorCalculator = () => {
  const [selectedTool, setSelectedTool] = useState("Area");

  const renderCalculator = () => {
    switch (selectedTool) {
      case "Area":
        return <AreaCalculator />;
      case "Volume":
        return <VolumeCalculator />;
      case "Material":
        return <MaterialCalculator />;
      case "Cost":
        return <CostCalculator />;
      case "Labour":
        return <LabourCalculator />;
      case "Trig":
        return <TrigCalculator />;
      default:
        return <AreaCalculator />;
    }
  };

  return (
    <div className="contractor-calculator">
      <CalculatorSidebar
        selectedTool={selectedTool}
        setSelectedTool={setSelectedTool}
      />
      <div className="calculator-main">
        <h2 className="calculator-title">
          Hominex Smart Calculator
        </h2>
        {renderCalculator()}
      </div>
      <AIFeatures />
    </div>
  );
};

export default ContractorCalculator;
