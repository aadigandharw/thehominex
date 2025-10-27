import React, { useState } from "react";

const AreaCalculator = () => {
  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [area, setArea] = useState(null);

  const calculate = () => {
    if (!length || !width) return alert("Please enter both values");
    setArea((length * width).toFixed(2));
  };

  return (
    <div className="calc-box">
      <h3>Area Calculator</h3>
      <input
        type="number"
        placeholder="Length (ft)"
        value={length}
        onChange={(e) => setLength(e.target.value)}
      />
      <input
        type="number"
        placeholder="Width (ft)"
        value={width}
        onChange={(e) => setWidth(e.target.value)}
      />
      <button onClick={calculate}>Calculate</button>
      {area && (
        <p className="result">
          Area: <strong>{area}</strong> sq. ft.
        </p>
      )}
    </div>
  );
};

export default AreaCalculator;
