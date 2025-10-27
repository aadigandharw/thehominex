import React, { useState } from "react";

const TrigCalculator = () => {
  const [angle, setAngle] = useState("");
  const [length, setLength] = useState("");
  const [height, setHeight] = useState(null);

  const calculate = () => {
    if (!angle || !length) return alert("Enter both values");
    const radians = (angle * Math.PI) / 180;
    setHeight((Math.tan(radians) * length).toFixed(2));
  };

  return (
    <div className="calc-box">
      <h3>Trigonometry Calculator</h3>
      <input type="number" placeholder="Angle (°)" value={angle} onChange={(e) => setAngle(e.target.value)} />
      <input type="number" placeholder="Base Length (ft)" value={length} onChange={(e) => setLength(e.target.value)} />
      <button onClick={calculate}>Find Height</button>
      {height && <p className="result">Height: <strong>{height}</strong> ft</p>}
    </div>
  );
};

export default TrigCalculator;
