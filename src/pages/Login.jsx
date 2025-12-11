import { useState } from "react";
import "./AuthStyles.css";   // use same neumorphism CSS

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* SUCCESS MESSAGE */}
        {success ? (
          <div className="success-message show">
            <div className="neu-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3>Success!</h3>
            <p>Redirecting to dashboard...</p>
          </div>
        ) : (
          <>
            {/* HEADER */}
            <div className="login-header">
              <div className="neu-icon">
                <div className="icon-inner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </div>
              </div>
              <h2>Welcome back</h2>
              <p>Please sign in to continue</p>
            </div>

            {/* FORM */}
            <form className="login-form" onSubmit={handleSubmit}>
              
              {/* EMAIL */}
              <div className={`form-group ${errors.email ? "error" : ""}`}>
                <div className="input-group neu-input">
                  <input 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder=" "
                  />
                  <label>Email address</label>
                  <div className="input-icon">
                    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
                      <path d="M4 4h16v16H4z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                </div>
                {errors.email && <span className="error-message show">{errors.email}</span>}
              </div>

              {/* PASSWORD */}
              <div className={`form-group ${errors.password ? "error" : ""}`}>
                <div className="input-group neu-input password-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder=" "
                  />
                  <label>Password</label>
                  <button
                    type="button"
                    className={`password-toggle neu-toggle ${showPassword ? "show-password" : ""}`}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <svg className="eye-open" viewBox="0 0 24 24" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>

                    <svg className="eye-closed" viewBox="0 0 24 24" strokeWidth="2">
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  </button>
                </div>
                {errors.password && (
                  <span className="error-message show">{errors.password}</span>
                )}
              </div>

              {/* BUTTON */}
              <button className={`neu-button login-btn ${loading ? "loading" : ""}`}>
                <span className="btn-text">Sign In</span>
                <div className="btn-loader">
                  <div className="neu-spinner"></div>
                </div>
              </button>

            </form>

            {/* SIGNUP LINK */}
            <div className="signup-link">
              <p>
                Don't have an account? <a href="/register">Sign up</a>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
