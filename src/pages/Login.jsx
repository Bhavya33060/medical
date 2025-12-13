import { useState } from "react";
import "./AuthStyles.css";
import { signInWithPopup } from "firebase/auth";
import {
  auth,
  googleProvider,
  githubProvider,
  microsoftProvider
} from "../firebase";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  /* ================= GOOGLE LOGIN ================= */
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Google User:", result.user);
      setSuccess(true);
      setTimeout(() => (window.location.href = "/"), 1200);
    } catch (error) {
      console.error("Google Login Error:", error);
      alert(error.message);
    }
  };

  /* ================= GITHUB LOGIN ================= */
  const handleGitHubLogin = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      console.log("GitHub User:", result.user);
      setSuccess(true);
      setTimeout(() => (window.location.href = "/"), 1200);
    } catch (error) {
      console.error("GitHub Login Error:", error);
      alert(error.message);
    }
  };
  const handleMicrosoftLogin = async () => {
  try {
    const result = await signInWithPopup(auth, microsoftProvider);
    console.log("Microsoft User:", result.user);
    setSuccess(true);
    setTimeout(() => (window.location.href = "/"), 1200);
  } catch (error) {
    console.error("Microsoft Login Error:", error);
    alert(error.message);
  }
};


  /* ================= FORM VALIDATION ================= */
  const validate = () => {
    let temp = {};

    if (!email) temp.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      temp.email = "Enter a valid email";

    if (!password) temp.password = "Password is required";
    else if (password.length < 6)
      temp.password = "Password must be at least 6 characters";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  /* ================= EMAIL LOGIN (UI ONLY) ================= */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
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
              <h3>Success!</h3>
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
                <h2>Welcome back</h2>
                <p>Please sign in to continue</p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* EMAIL */}
                <div className={`form-group ${errors.email ? "error" : ""}`}>
                  <div className="neu-input">
                    <input
                      type="email"
                      placeholder=" "
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <label>Email address</label>
                  </div>
                  {errors.email && (
                    <span className="error-message">{errors.email}</span>
                  )}
                </div>

                {/* PASSWORD */}
                <div className={`form-group ${errors.password ? "error" : ""}`}>
                  <div className="neu-input password-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder=" "
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <label>Password</label>

                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      <svg
                        className={!showPassword ? "eye-icon" : "hidden"}
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        fill="none"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>

                      <svg
                        className={showPassword ? "eye-icon" : "hidden"}
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        fill="none"
                      >
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    </button>
                  </div>
                  {errors.password && (
                    <span className="error-message">{errors.password}</span>
                  )}
                </div>

                {/* OPTIONS */}
                <div className="form-options">
                  <label className="remember-me">
                    <input type="checkbox" /> Remember me
                  </label>
                  <a href="#" className="forgot-password">
                    Forgot password?
                  </a>
                </div>

                {/* SIGN IN */}
                <button
                  type="submit"
                  className={`neu-button login-btn ${loading ? "loading" : ""}`}
                >
                  <span className="btn-text">Sign In</span>
                  <div className="btn-loader">
                    <div className="neu-spinner"></div>
                  </div>
                </button>

                {/* DIVIDER */}
                <div className="divider">
                  <span>OR CONTINUE WITH</span>
                </div>

                {/* SOCIAL LOGIN */}
                <div className="social-login">
                  <button
                    type="button"
                    className="social-btn"
                    onClick={handleGoogleLogin}
                  >
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" />
                  </button>

                  <button
                    type="button"
                    className="social-btn"
                    onClick={handleGitHubLogin}
                  >
                    <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" />
                  </button>

                 <button
  type="button"
  className="social-btn"
  onClick={handleMicrosoftLogin}
>
  <img
    src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg"
    alt="Microsoft"
  />
</button>


                </div>
              </form>

              <div className="signup-link">
                <p>
                  Don't have an account? <a href="/register">Sign up</a>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
