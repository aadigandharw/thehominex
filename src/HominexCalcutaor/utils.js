// src/utils/conversions.js

export const feetInchToMeter = (feet, inch) => {
  const totalFeet = parseFloat(feet || 0) + parseFloat(inch || 0) / 12;
  return totalFeet * 0.3048;
};

export const meterToFeetInch = (meters) => {
  const totalInches = meters / 0.0254;
  const feet = Math.floor(totalInches / 12);
  const inches = Math.round(totalInches % 12);
  return { feet, inches };
};
