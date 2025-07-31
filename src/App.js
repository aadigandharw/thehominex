import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";
import Home from "./Pages/Home/Home";
import Pricing from "./Pages/Pricing/Pricing";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import HowItWorks from "./Pages/HowItWorks/HowItWorks";
import Testimonials from './Pages/Testimonials/Testimonials'
import Features from './Pages/Features/Features'
import Team from './Pages/Team/Team'
import Founder from "./Pages/Founder/Founder";
import Layout from './Pages/Layout/Layout'
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import Dashboard from "./Pages/Dashboard/Dashboard";
import Profile from './Pages/Profile/Profile'
import BlogPage from "./Pages/BlogPages/BlogPage";
import FAQ from "./Component/FAQ/FAQ";



// Wrapper component to handle location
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
        {/* Add more routes as needed */}
      </Routes>

      {/* Footer will be hidden only on Home page */}
      {!isHomePage && <Footer />}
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
