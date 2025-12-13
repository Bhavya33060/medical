import { useState } from "react";
import "./AuthStyles.css";
import { signInWithPopup } from "firebase/auth";
import {
  auth,
  googleProvider,
  githubProvider,
  microsoftProvider,
} from "../firebase";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [role, setRole] = useState("user");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* ================= FORM HANDLING ================= */
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value.trimStart() });

  const validate = () => {
    let temp = {};

    if (!form.name) temp.name = "Full name is required";
    if (!form.email) temp.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      temp.email = "Enter a valid email";

    if (!form.password) temp.password = "Password is required";
    else if (form.password.length < 6)
      temp.password = "Password must be at least 6 characters";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  /* ================= EMAIL REGISTER (UI ONLY) ================= */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => (window.location.href = "/login"), 1500);
    }, 1200);
  };

  /* ================= GOOGLE REGISTER ================= */
  const handleGoogleRegister = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Google User:", result.user);
      console.log("Role:", role);

      setSuccess(true);
      setTimeout(() => (window.location.href = "/"), 1200);
    } catch (err) {
      alert(err.message);
    }
  };

  /* ================= GITHUB REGISTER ================= */
  const handleGitHubRegister = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      console.log("GitHub User:", result.user);
      console.log("Role:", role);

      setSuccess(true);
      setTimeout(() => (window.location.href = "/"), 1200);
    } catch (err) {
      alert(err.message);
    }
  };

  /* ================= MICROSOFT REGISTER ================= */
  const handleMicrosoftRegister = async () => {
    try {
      const result = await signInWithPopup(auth, microsoftProvider);
      console.log("Microsoft User:", result.user);
      console.log("Role:", role);

      setSuccess(true);
      setTimeout(() => (window.location.href = "/"), 1200);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="login-container">
        <div className="login-card">

          {success ? (
            <div className="success-message show">
              <div className="neu-icon">
                <svg viewBox="0 0 24 24" strokeWidth="3" fill="none">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3>Account Created!</h3>
              <p>Redirecting...</p>
            </div>
          ) : (
            <>
              <div className="login-header">
                <div className="neu-icon">
                  <svg viewBox="0 0 24 24" strokeWidth="2" fill="none">
                    <circle cx="12" cy="7" r="4" />
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  </svg>
                </div>
                <h2>Create Account</h2>
                <p>Sign up to continue</p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* ROLE */}
                <div className="form-group">
                  <label className="role-label">Register As</label>
                  <select
                    className="role-dropdown"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="user">User</option>
                    <option value="pharmacy">Pharmacy</option>
                    <option value="ngo">NGO</option>
                  </select>
                </div>

                {/* NAME */}
                <div className={`form-group ${errors.name ? "error" : ""}`}>
                  <div className="neu-input">
                    <input
                      name="name"
                      placeholder=" "
                      value={form.name}
                      onChange={handleChange}
                    />
                    <label>Full Name</label>
                  </div>
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                {/* EMAIL */}
                <div className={`form-group ${errors.email ? "error" : ""}`}>
                  <div className="neu-input">
                    <input
                      name="email"
                      type="email"
                      placeholder=" "
                      value={form.email}
                      onChange={handleChange}
                    />
                    <label>Email Address</label>
                  </div>
                  {errors.email && (
                    <span className="error-message">{errors.email}</span>
                  )}
                </div>

                {/* PASSWORD */}
                <div className={`form-group ${errors.password ? "error" : ""}`}>
                  <div className="neu-input password-group">
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder=" "
                      value={form.password}
                      onChange={handleChange}
                    />
                    <label>Password</label>

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      👁
                    </button>
                  </div>
                  {errors.password && (
                    <span className="error-message">{errors.password}</span>
                  )}
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`neu-button ${loading ? "loading" : ""}`}
                >
                  <span className="btn-text">Sign Up</span>
                </button>

                {/* DIVIDER */}
                <div className="divider">
                  <span>OR SIGN UP WITH</span>
                </div>

                {/* SOCIAL SIGNUP */}
                <div className="social-login">
                  <button type="button" className="social-btn" onClick={handleGoogleRegister}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" />
                  </button>

                  <button type="button" className="social-btn" onClick={handleGitHubRegister}>
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" />
                  </button>

                  <button type="button" className="social-btn" onClick={handleMicrosoftRegister}>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" />
                  </button>
                </div>
              </form>

              <div className="signup-link">
                Already have an account? <a href="/login">Login</a>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Register;
