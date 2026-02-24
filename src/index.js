import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

// 👇 Google OAuth import
import { GoogleOAuthProvider } from '@react-oauth/google';

// 👇 RoleContext import
import { RoleProvider } from './context/RoleContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* 👇 GoogleOAuthProvider sabse upar hona chahiye */}
    {/* Dummy Add Kiya Hu  */}
    <GoogleOAuthProvider clientId="875614753552-fv2ldrhuvd743joakfbubplvj3so8t9f.apps.googleusercontent.com">
      <RoleProvider>
        <App />
      </RoleProvider>
    </GoogleOAuthProvider>
  </React.StrictMode>
);

reportWebVitals();