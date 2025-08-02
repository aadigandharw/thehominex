import React from 'react';
import './Plans.css';
import { FaCheckCircle } from 'react-icons/fa';

const plans = [
  {
    name: 'Free',
    price: '₹0',
    features: ['Basic Layout Generator', 'Limited Customization', 'No Support'],
    button: 'Get Started',
  },
  {
    name: 'Pro',
    price: '₹199/month',
    features: ['Advanced Layouts', 'Furniture Suggestions', 'Email Support'],
    button: 'Upgrade Now',
  },
  {
    name: 'Premium',
    price: '₹499/month',
    features: ['AI Layout with 3D Preview', 'WhatsApp Bot Access', 'Priority Support'],
    button: 'Go Premium',
  },
];

const Plans = () => {
  return (
    <section className="plans-section" id="plans">
      <h2 className="plans-title">Choose Your Plan</h2>
      <div className="plans-container">
        {plans.map((plan, index) => (
          <div className={`plan-card ${plan.name.toLowerCase()}`} key={index}>
            <h3>{plan.name}</h3>
            <p className="plan-price">{plan.price}</p>
            <ul className="plan-features">
              {plan.features.map((feature, i) => (
                <li key={i}><FaCheckCircle className="check-icon" /> {feature}</li>
              ))}
            </ul>
            <button className="plan-btn">{plan.button}</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Plans;
