import React, { useState } from "react";
import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../Service/Service";
import { toast } from "react-toastify"; // ✅ Import toast

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await loginUser({ email, password });
      const { access, refresh, user } = response;

      // ✅ Store everything
      localStorage.setItem("hominexAccessToken", access);
      localStorage.setItem("hominexRefreshToken", refresh);
      localStorage.setItem("hominexUser", JSON.stringify(user));
      localStorage.setItem("hominexLoggedIn", "true");

      // ✅ Show toast message instead of alert
      toast.success(`Welcome back ${user?.name || ""}! 👋`, {
        position: "top-center",
        autoClose: 2500,
        theme: "colored", // ✅ Hominex theme CSS se colored hoga
      });

      // Small delay for smooth transition
      setTimeout(() => {
        navigate("/choose-role");
      }, 1200);
    } catch (err) {
      console.error("Login Error:", err);
      const errorMsg = err.detail || err.error || "Invalid email or password";
      setError(errorMsg);

      toast.error(errorMsg, {
        position: "top-center",
        autoClose: 2500,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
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

        {error && <p className="error-text">{error}</p>}

        <p className="signup-link">
          Don’t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
