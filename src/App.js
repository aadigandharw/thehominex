import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { Navigate } from "react-router-dom";

// Toast Messages
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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
// import LayoutPage from "./Pages/Layout/Layout";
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

// ContractorCalculator
import HominexCalculator from "../src/HominexCalcutaor/HominexCalculator";

// LabourMistri Import Section
import LabourMistriAttendanceView from "../src/LabourMistri/AttendanceRecord/AttendanceListView";
import LabourMistriPaymentView from "../src/LabourMistri/PaymentRecord/PaymentListView";


// DreamerDashboard 
import DreamerDashboard from ".././src/Pages/Dashboard/DreamerDashboard";

// ✅ ProtectedRoute wrapper
function ProtectedRoute({ children }) {
  const navigate = useNavigate();
  useEffect(() => {
    const loggedIn = localStorage.getItem("hominexLoggedIn");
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
  const hideHeaderFooterRoutes = [
    "/login",
    "/signup",
    "/contractor/workers",
    "/contractor/employ-attendance",
    "/contractor/employ-payment",
    "/contractor/attendance-record",
    "/contractor/payment-record",
    "/contractor/project-track",
    "/contractor/project-NewProject",
    "/employee/AttendanceList",
    "/employee/PaymentList",
    "/homespace",
    "/profile"
  ];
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
            <ProtectedRoute>
              <ChilderLayout>
                <About />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Contact />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/howitworks"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <HowItWorks />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/testimonials"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Testimonials />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/features"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Features />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/founder"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Founder />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        {/* <Route
          path="/layout"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <LayoutPage />
              </ChilderLayout>
            </ProtectedRoute>
          }
        /> */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Profile />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/users/:userId/profile"
          element={
            <ChilderLayout>
              <Profile />
            </ChilderLayout>
          }
        />

        <Route
          path="/blog"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <BlogPage />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/projects"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <MyProjects />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        {/* ✅ Choose Role — ek baar choose hone ke baad redirect */}
        <Route
          path="/choose-role"
          element={
            localStorage.getItem("hominexRoleChosen") === "true" ? (
              <Navigate to="/" replace />
            ) : (
              <ProtectedRoute>
                <ChilderLayout>
                  <ChooseRole />
                </ChilderLayout>
              </ProtectedRoute>
            )
          }
        />
        <Route
          path="/homespace"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Homespace />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/faq"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <FAQ />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/privacy-policy"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <PrivacyPolicy />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/terms"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <TermsAndConditions />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/support"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Support />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/chatbot"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <ChatBot />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/plans"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <Plans />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/coming-soon"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <ComingSoon />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/feedBack"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <FeedBack />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/exploreLayout"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <ExploreLayouts />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        {/* ✅ Contractor Dashboard */}
        <Route
          path="/contractor/workers"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <WorkerDetails />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/employ-attendance"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <EmployAttendance />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/employ-payment"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <EmployPayment />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        {/* ContractorCalculator */}
        <Route
          path="/hominexcalculator"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <HominexCalculator />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        {/* Contractor Record */}
        <Route
          path="/contractor/attendance-record"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <AttendanceRecord />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/payment-record"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <PaymentRecord />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        {/* Contractor Project */}
        <Route
          path="/contractor/project-track"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <TrackProject />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/contractor/project-NewProject"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <AddNewProject />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        {/* LabourMistri Section  */}
        <Route
          path="/employee/AttendanceList"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <LabourMistriAttendanceView />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee/PaymentList"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <LabourMistriPaymentView />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />


        <Route
          path="/dreamerDashboard"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <DreamerDashboard />
              </ChilderLayout>
            </ProtectedRoute>
          }
        />

        {/* ✅ Dashboard */}
        <Route
          path="/dashboard-router"
          element={
            <ProtectedRoute>
              <ChilderLayout>
                <DashboardRouter />
              </ChilderLayout>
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
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
        />
      </RoleProvider>
    </BrowserRouter>
  );
}

export default App;
