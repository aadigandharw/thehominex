import React, { useState } from "react";

const CostCalculator = () => {
  const [area, setArea] = useState("");
  const [rate, setRate] = useState("");
  const [cost, setCost] = useState(null);

  const calculate = () => {
    if (!area || !rate) return alert("Enter both fields");
    setCost((area * rate).toFixed(2));
  };

  return (
    <div className="calc-box">
      <h3>Cost Estimator</h3>
      <input type="number" placeholder="Area (sq. ft.)" value={area} onChange={(e) => setArea(e.target.value)} />
      <input type="number" placeholder="Rate (₹/sq.ft)" value={rate} onChange={(e) => setRate(e.target.value)} />
      <button onClick={calculate}>Calculate</button>
      {cost && <p className="result">Estimated Cost: <strong>₹{cost}</strong></p>}
    </div>
  );
};

export default CostCalculator;
