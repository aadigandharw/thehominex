import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

// 👇 RoleContext import karo
import { RoleProvider } from './context/RoleContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 👇 Yaha App ko RoleProvider ke andar wrap karna hoga */}
    <RoleProvider>
      <App />
    </RoleProvider>
  </React.StrictMode>
);

reportWebVitals();
