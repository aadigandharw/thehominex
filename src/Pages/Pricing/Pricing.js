import React from "react";
import "./Pricing.css";
import { Card, Button } from "antd";

const Pricing = () => {
  const pricingData = [
    {
      title: "1BHK Layout",
      price: "₹199/plan",
      features: [
        "Basic 1BHK Floor Plan",
        "AI-Powered Layout",
        "Downloadable PDF",
      ],
    },
    {
      title: "2BHK Smart Plan",
      price: "₹399/plan",
      features: [
        "Customized 2BHK Design",
        "Built-up Area Plan",
        "Free Revisions (1)",
      ],
    },
    {
      title: "3D Layout View",
      price: "₹699/plan",
      features: [
        "2D + 3D Structure View",
        "Interior Suggestions",
        "Visualization Preview",
      ],
    },
    {
      title: "Full House Plan",
      price: "₹1,499/plan",
      features: [
        "3–4BHK Full Layout",
        "Rooms + Furniture Mapped",
        "Export to Sweet Home 3D",
      ],
    },
    {
      title: "AI Optimized Plan",
      price: "₹999/plan",
      features: [
        "AI-Optimized Floor Design",
        "Space-Efficient Layout",
        "Energy Flow Optimization",
      ],
    },
    {
      title: "Custom Upload",
      price: "₹1,299/plan",
      features: [
        "Upload Requirements",
        "AI + Human Hybrid Plan",
        "Includes Comments & Notes",
      ],
    },
    {
      title: "Architect Review",
      price: "₹1,999/plan",
      features: [
        "Plan Reviewed by Architect",
        "Suggestions + Correction",
        "Premium Feedback Report",
      ],
    },
    {
      title: "Builder/Agency Pack",
      price: "₹4,999/month",
      features: [
        "Unlimited Layouts",
        "Custom Branding",
        "Client-Friendly Downloads",
      ],
    },
  ];

  return (
    <div className="pricing-wrapper">
      <h2 className="pricing-heading">Our Pricing Plans</h2>
      <div className="pricing-grid">
        {pricingData.map((plan, index) => (
          <Card key={index} className="pricing-card" bordered={false}>
            <h3>{plan.title}</h3>
            <p className="price">{plan.price}</p>
            <ul className="features">
              {plan.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
            <Button className="select-button">Select Plan</Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
