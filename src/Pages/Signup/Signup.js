import React, { useState } from "react";
import "./Signup.css";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../Service/Service";
import { toast, ToastContainer } from "react-toastify"; // ✅ Toast
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match. Please try again.", {
        position: "top-center",
        autoClose: 2500,
        theme: "colored",
      });
      return;
    }

    setLoading(true);

    try {
      const newUser = { name, email, password };
      const registerRes = await registerUser(newUser);
      console.log("✅ Registration Response:", registerRes);

      toast.success("Signup successful! Please Login...", {
        position: "top-center",
        autoClose: 2500,
        theme: "colored",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      console.error("Signup Error:", err);
      const errorMsg = err.detail || err.error || "Signup failed";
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
    <div className="signup-page">
      <ToastContainer /> {/* ✅ Toast container */}
      <div className="signup-card">
        <h2 className="signup-title">Create Your Hominex Account 🏡</h2>
        <p className="signup-subtitle">Start designing your dream home now!</p>

        <form className="signup-form" onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
          <input
            type="password"
            placeholder="Confirm Password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button type="submit" disabled={loading}>
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>

        <p className="login-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
