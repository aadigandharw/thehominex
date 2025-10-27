import React from "react";
import { FaRobot, FaLock } from "react-icons/fa";

const AIFeatures = () => (
  <div className="ai-features">
    <div className="ai-header">
      <FaRobot className="ai-icon" />
      <h3>AI Insights (Coming Soon)</h3>
    </div>
    <p>💡 Predict materials, time & cost automatically using AI.</p>
    <p>🚀 Upgrade to <strong>Hominex Pro</strong> for full access.</p>
    <div className="lock-section">
      <FaLock /> <span>Pro Subscription Required</span>
    </div>
  </div>
);

export default AIFeatures;
