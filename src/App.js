import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";
import Home from "./Pages/Home/Home";
import Pricing from "./Pages/Pricing/Pricing";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import HowItWorks from "./Pages/HowItWorks/HowItWorks";
import Testimonials from './Pages/Testimonials/Testimonials';
import Features from './Pages/Features/Features';
import Team from './Pages/Team/Team';
import Founder from "./Pages/Founder/Founder";
import Layout from './Pages/Layout/Layout';
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Profile from './Pages/Profile/Profile';
import BlogPage from "./Pages/BlogPages/BlogPage";
import FAQ from "./Component/FAQ/FAQ";
import PrivacyPolicy from "./Component/PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from './Component/TermsAndConditions/TermsAndConditions';
import Support from './Component/Support/Support'
import ChatBot from "./Component/ChatBot/ChatBot";
import Plans from "./Component/Plans/Plans";
import MyProjects from './Pages/MyProject/MyProject';
import ComingSoon from './Component/ComingSoon/ComingSoon'

import WhatsAppSupport from "./Component/WhatsAppChatButton/WhatsAppChatButton"; // ✅ correct path


function MainApp() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/howitworks" element={<HowItWorks />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/features" element={<Features />} />
        <Route path="/team" element={<Team />} />
        <Route path="/founder" element={<Founder />} />
        <Route path="/layout" element={<Layout />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path ="/support" element={<Support/>} />
        <Route path="/chatbot" element={<ChatBot />} />
        <Route path = "/plans" element ={<Plans />} />
        <Route path="/projects" element={<MyProjects />} />
        <Route path ="coming-soon" element={<ComingSoon/>} />
        

        {/* Add Here Your New Component */}
      </Routes>

      {/* ✅ Only show Footer and WhatsAppSupport when not on Home page */}
      {!isHomePage && (
        <>
          
          <WhatsAppSupport />
          <Footer />
          
        </>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <MainApp />
    </BrowserRouter>
  );
}

export default App;
