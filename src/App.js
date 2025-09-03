import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

// ✅ Layout Components
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";
import WhatsAppSupport from "./Component/WhatsAppChatButton/WhatsAppChatButton";

// ✅ Pages
import Home from "./Pages/Home/Home";
import Pricing from "./Pages/Pricing/Pricing";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import HowItWorks from "./Pages/HowItWorks/HowItWorks";
import Testimonials from "./Pages/Testimonials/Testimonials";
import Features from "./Pages/Features/Features";
import Team from "./Pages/Team/Team";
import Founder from "./Pages/Founder/Founder";
import Layout from "./Pages/Layout/Layout";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import Profile from "./Pages/Profile/Profile";
import BlogPage from "./Pages/BlogPages/BlogPage";
import MyProjects from "./Pages/MyProject/MyProject";
import ChooseRole from "./Pages/ChooseRole/ChooseRole";

// ✅ Components
import FAQ from "./Component/FAQ/FAQ";
import PrivacyPolicy from "./Component/PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from "./Component/TermsAndConditions/TermsAndConditions";
import Support from "./Component/Support/Support";
import ChatBot from "./Component/ChatBot/ChatBot";
import Plans from "./Component/Plans/Plans";
import ComingSoon from "./Component/ComingSoon/ComingSoon";

// Hominex Social Media Feature Homespac
import Homespace from './HomeSpace/Homespace'

// ✅ Context
import { RoleProvider } from "./context/RoleContext";

// ✅ single dashboard entry
import DashboardRouter from "./Pages/DashboardRouter/DashboardRouter";

function MainApp() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      <Header />

      <Routes>
        {/* ✅ Main Routes */}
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
        <Route path="/profile" element={<Profile />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/projects" element={<MyProjects />} />
        <Route path="/choose-role" element={<ChooseRole />} />

        {/* ✅ Extra Components */}
        <Route path="/faq" element={<FAQ />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/support" element={<Support />} />
        <Route path="/chatbot" element={<ChatBot />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/coming-soon" element={<ComingSoon />} />

        <Route path="/dashboard-router" element={<DashboardRouter />} />
        <Route path="/homespace" element={<Homespace/>} />

        {/* 🔹 Add new routes here */}
      </Routes>

      {/* ✅ Footer & WhatsApp Support => Home page pe hide */}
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
      <RoleProvider>
        <MainApp />
      </RoleProvider>
    </BrowserRouter>
  );
}

export default App;
