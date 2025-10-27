import React, { useState } from "react";

const MaterialCalculator = () => {
  const [area, setArea] = useState("");
  const [cement, setCement] = useState(null);

  const calculate = () => {
    if (!area) return alert("Enter area first");
    setCement((area * 0.4).toFixed(2)); // simple ratio
  };

  return (
    <div className="calc-box">
      <h3>Material Estimator</h3>
      <input type="number" placeholder="Area (sq. ft.)" value={area} onChange={(e) => setArea(e.target.value)} />
      <button onClick={calculate}>Estimate</button>
      {cement && <p className="result">Approx Cement: <strong>{cement}</strong> bags</p>}
    </div>
  );
};

export default MaterialCalculator;
