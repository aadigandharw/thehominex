import React, { useState } from "react";

const VolumeCalculator = () => {
  const [l, setL] = useState("");
  const [w, setW] = useState("");
  const [h, setH] = useState("");
  const [volume, setVolume] = useState(null);

  const calculate = () => {
    if (!l || !w || !h) return alert("Please enter all dimensions");
    setVolume((l * w * h).toFixed(2));
  };

  return (
    <div className="calc-box">
      <h3>Volume Calculator</h3>
      <input type="number" placeholder="Length (ft)" value={l} onChange={(e) => setL(e.target.value)} />
      <input type="number" placeholder="Width (ft)" value={w} onChange={(e) => setW(e.target.value)} />
      <input type="number" placeholder="Height (ft)" value={h} onChange={(e) => setH(e.target.value)} />
      <button onClick={calculate}>Calculate</button>
      {volume && <p className="result">Volume: <strong>{volume}</strong> cu. ft.</p>}
    </div>
  );
};

export default VolumeCalculator;
