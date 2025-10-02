import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

// ✅ Layout Components
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";

// ✅ Pages
import Home from "./Pages/Home/Home";
import Pricing from "./Pages/Pricing/Pricing";
import About from "./Pages/About/About";
import Contact from "./Pages/Contact/Contact";
import HowItWorks from "./Pages/HowItWorks/HowItWorks";
import Testimonials from "./Pages/Testimonials/Testimonials";
import Features from "./Pages/Features/Features";
import Founder from "./Pages/Founder/Founder";
import LayoutPage from "./Pages/Layout/Layout";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import Profile from "./Pages/Profile/Profile";
import BlogPage from "./Pages/BlogPages/BlogPage";
import MyProjects from "./Pages/MyProject/MyProject";
import ChooseRole from "./Pages/ChooseRole/ChooseRole";
import FAQ from "./Component/FAQ/FAQ";
import PrivacyPolicy from "./Component/PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from "./Component/TermsAndConditions/TermsAndConditions";
import Support from "./Component/Support/Support";
import ChatBot from "./Component/ChatBot/ChatBot";
import Plans from "./Component/Plans/Plans";
import ComingSoon from "./Component/ComingSoon/ComingSoon";
import FeedBack from "./Component/FeedBack/FeedBack";

// Hominex Social Media Feature Homespace
import Homespace from "./HomeSpace/Homespace";

// ✅ Context
import { RoleProvider } from "./context/RoleContext";

// Layout wrapper
import ChilderLayout from "../src/Layout";

// ✅ Dashboard
import DashboardRouter from "./Pages/DashboardRouter/DashboardRouter";

// ContractorDashBoard
import WorkerDetails from "../src/Contractor/Worker/EmployData";
import EmployAttendance from "../src/Contractor/Worker/EmployAttendance";
import EmployPayment from "./Contractor/Worker/EmployPayment";

// Contractor Record
import AttendanceRecord from "../src/Contractor/Record/AttendanceRecord";
import PaymentRecord from "../src/Contractor/Record/PaymentRecord";

// Contractor Project
import TrackProject from "../src/Contractor/Project/TrackProjectProgress";
import AddNewProject from "../src/Contractor/Project/AddNewProject";

// Scroll To Top
import ScrollToTop from "./ScrollToTop";
import ExploreLayouts from "./Pages/Home/ExploreLayout";

// ✅ ProtectedRoute wrapper
function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  useEffect(() => {
    const loggedIn = localStorage.getItem("hominestLoggedIn");
    if (loggedIn !== "true") {
      navigate("/login");
    }
  }, [navigate]);
  return children;
}

function MainApp() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  // ✅ Header/Footer hide karne ke liye routes list
  const hideHeaderFooterRoutes = ["/login", "/signup"];
  const shouldHideHeaderFooter = hideHeaderFooterRoutes.includes(
    location.pathname
  );

  return (
    <>
      <ScrollToTop />

      {/* ✅ Header: hide only on login/signup */}
      {!shouldHideHeaderFooter && <Header />}

      <Routes>
        {/* ✅ Normal Pages with ChilderLayout */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Home />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/pricing"
          element={
            <ChilderLayout>
              <Pricing />
            </ChilderLayout>
          }
        />
        <Route
          path="/about"
          element={
            <ChilderLayout>
              <About />
            </ChilderLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <ChilderLayout>
              <Contact />
            </ChilderLayout>
          }
        />
        <Route
          path="/howitworks"
          element={
            <ChilderLayout>
              <HowItWorks />
            </ChilderLayout>
          }
        />
        <Route
          path="/testimonials"
          element={
            <ChilderLayout>
              <Testimonials />
            </ChilderLayout>
          }
        />
        <Route
          path="/features"
          element={
            <ChilderLayout>
              <Features />
            </ChilderLayout>
          }
        />
        <Route
          path="/founder"
          element={
            <ChilderLayout>
              <Founder />
            </ChilderLayout>
          }
        />
        <Route
          path="/layout"
          element={
            <ChilderLayout>
              <LayoutPage />
            </ChilderLayout>
          }
        />
        <Route
          path="/profile"
          element={
            <ChilderLayout>
              <Profile />
            </ChilderLayout>
          }
        />
        <Route
          path="/blog"
          element={
            <ChilderLayout>
              <BlogPage />
            </ChilderLayout>
          }
        />
        <Route
          path="/projects"
          element={
            <ChilderLayout>
              <MyProjects />
            </ChilderLayout>
          }
        />
        <Route
          path="/choose-role"
          element={
            <ChilderLayout>
              <ChooseRole />
            </ChilderLayout>
          }
        />
        <Route
          path="/homespace"
          element={
            <ChilderLayout>
              <Homespace />
            </ChilderLayout>
          }
        />
        <Route
          path="/faq"
          element={
            <ChilderLayout>
              <FAQ />
            </ChilderLayout>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <ChilderLayout>
              <PrivacyPolicy />
            </ChilderLayout>
          }
        />
        <Route
          path="/terms"
          element={
            <ChilderLayout>
              <TermsAndConditions />
            </ChilderLayout>
          }
        />
        <Route
          path="/support"
          element={
            <ChilderLayout>
              <Support />
            </ChilderLayout>
          }
        />
        <Route
          path="/chatbot"
          element={
            <ChilderLayout>
              <ChatBot />
            </ChilderLayout>
          }
        />
        <Route
          path="/plans"
          element={
            <ChilderLayout>
              <Plans />
            </ChilderLayout>
          }
        />
        <Route
          path="/coming-soon"
          element={
            <ChilderLayout>
              <ComingSoon />
            </ChilderLayout>
          }
        />
        <Route
          path="/feedBack"
          element={
            <ChilderLayout>
              <FeedBack />
            </ChilderLayout>
          }
        />

        <Route
          path="/exploreLayout"
          element={
            <ChilderLayout>
              <ExploreLayouts/>
            </ChilderLayout>
          }
        />

        {/* ✅ Contractor Dashboard */}
        <Route
          path="/contractor/workers"
          element={
            <ProtectedRoute>
              <WorkerDetails />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/employ-attendance"
          element={
            <ProtectedRoute>
              <EmployAttendance />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/employ-payment"
          element={
            <ProtectedRoute>
              <EmployPayment />
            </ProtectedRoute>
          }
        />

        {/* Contractor Record */}
        <Route
          path="/contractor/attendance-record"
          element={
            <ProtectedRoute>
              <AttendanceRecord />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/payment-record"
          element={
            <ProtectedRoute>
              <PaymentRecord />
            </ProtectedRoute>
          }
        />

        {/* Contractor Project */}
        <Route
          path="/contractor/project-track"
          element={
            <ProtectedRoute>
              <TrackProject />
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/project-NewProject"
          element={
            <ProtectedRoute>
              <AddNewProject />
            </ProtectedRoute>
          }
        />

        {/* ✅ Dashboard */}
        <Route
          path="/dashboard-router"
          element={
            <ProtectedRoute>
              <DashboardRouter />
            </ProtectedRoute>
          }
        />

        {/* ✅ Login/Signup directly (without ChilderLayout) */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* ✅ Footer: hide only on login/signup */}
      {!isHomePage && !shouldHideHeaderFooter && <Footer />}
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
