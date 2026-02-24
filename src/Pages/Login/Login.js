import React, { useState, useEffect } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../Service/Service";
import { toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";

// 🔥 LIVE BACKEND URL (Render)
const API_BASE_URL = "https://hominex-be-1.onrender.com";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Auto redirect if already logged in
  useEffect(() => {
    const loggedIn = localStorage.getItem("hominexLoggedIn");
    const roleChosen = localStorage.getItem("hominexRoleChosen");

    if (loggedIn === "true" && roleChosen === "true") {
      navigate("/dashboard-router");
    }
  }, [navigate]);

  // ===========================
  // 🔹 Normal Email Login
  // ===========================
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await loginUser({ email, password });
      const { access, refresh, user } = response;

      localStorage.setItem("hominexAccessToken", access);
      localStorage.setItem("hominexRefreshToken", refresh);
      localStorage.setItem("hominexUser", JSON.stringify(user));
      localStorage.setItem("hominexLoggedIn", "true");

      if (user.role) {
        localStorage.setItem("userRole", user.role);
        localStorage.setItem("hominexRoleChosen", "true");
      }

      toast.success(`Welcome back ${user?.name || ""}! 👋`, {
        position: "top-center",
        autoClose: 2000,
      });

      setTimeout(() => {
        if (user.role) {
          navigate("/dashboard-router");
        } else {
          navigate("/choose-role");
        }
      }, 1200);

    } catch (err) {
      console.error("Login Error:", err);
      const errorMsg =
        err?.response?.data?.detail ||
        err?.detail ||
        err?.error ||
        "Invalid email or password";

      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // ===========================
  // 🔹 Google Login (LIVE BACKEND)
  // ===========================
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/google/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: credentialResponse.credential,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Google login failed");
      }

      localStorage.setItem("hominexAccessToken", data.access);
      localStorage.setItem("hominexRefreshToken", data.refresh);
      localStorage.setItem("hominexUser", JSON.stringify(data.user));
      localStorage.setItem("hominexLoggedIn", "true");

      // If role system needed later
      if (data.user.role) {
        localStorage.setItem("userRole", data.user.role);
        localStorage.setItem("hominexRoleChosen", "true");
      }

      toast.success("Google Login Successful 🎉");

      navigate("/dashboard-router");

    } catch (error) {
      console.error("Google Login Error:", error);
      toast.error(error.message || "Google Login Failed ❌");
    }
  };

  const handleGoogleError = () => {
    toast.error("Google Login Failed ❌");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">Welcome Back 👋</h2>
        <p className="login-subtitle">Login to your Hominex account</p>

        <form className="login-form" onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* 🔥 OR Divider */}
        <div style={{ margin: "20px 0", textAlign: "center" }}>
          <p style={{ marginBottom: "10px", fontWeight: "500" }}>OR</p>
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>

        {error && <p className="error-text">{error}</p>}

        <p className="signup-link">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;