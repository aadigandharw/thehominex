import React, { useState } from "react";

const LabourCalculator = () => {
  const [workers, setWorkers] = useState("");
  const [days, setDays] = useState("");
  const [wage, setWage] = useState("");
  const [total, setTotal] = useState(null);

  const calculate = () => {
    if (!workers || !days || !wage) return alert("Enter all details");
    setTotal((workers * days * wage).toFixed(2));
  };

  return (
    <div className="calc-box">
      <h3>Labour Cost Calculator</h3>
      <input type="number" placeholder="No. of Workers" value={workers} onChange={(e) => setWorkers(e.target.value)} />
      <input type="number" placeholder="No. of Days" value={days} onChange={(e) => setDays(e.target.value)} />
      <input type="number" placeholder="Wage per Day (₹)" value={wage} onChange={(e) => setWage(e.target.value)} />
      <button onClick={calculate}>Calculate</button>
      {total && <p className="result">Total Labour Cost: <strong>₹{total}</strong></p>}
    </div>
  );
};

export default LabourCalculator;
