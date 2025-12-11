import { useState } from "react";
import "./AuthStyles.css";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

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
    <div className="login-container">
      <div className="login-card">

        {success ? (
          <div className="success-message show">
            <div className="neu-icon">
              <svg viewBox="0 0 24 24" strokeWidth="3">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3>Account Created!</h3>
            <p>Redirecting to login...</p>
          </div>
        ) : (
          <>
            <div className="login-header">
              <div className="neu-icon">
                <div className="icon-inner">
                  <svg viewBox="0 0 24 24" strokeWidth="2">
                    <circle cx="12" cy="7" r="4" />
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  </svg>
                </div>
              </div>
              <h2>Create Account</h2>
              <p>Sign up to continue</p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* NAME */}
              <div className={`form-group ${errors.name ? "error" : ""}`}>
                <div className="input-group neu-input">
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder=" "
                  />
                  <label>Full Name</label>
                </div>
                {errors.name && <span className="error-message show">{errors.name}</span>}
              </div>

              {/* EMAIL */}
              <div className={`form-group ${errors.email ? "error" : ""}`}>
                <div className="input-group neu-input">
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder=" "
                  />
                  <label>Email Address</label>
                </div>
                {errors.email && <span className="error-message show">{errors.email}</span>}
              </div>

              {/* PASSWORD */}
              <div className={`form-group ${errors.password ? "error" : ""}`}>
                <div className="input-group neu-input password-group">
                  <input
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    placeholder=" "
                  />
                  <label>Password</label>

                  <button
                    type="button"
                    className={`password-toggle neu-toggle ${showPassword ? "show-password" : ""}`}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <svg className="eye-open" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                    <svg className="eye-closed" viewBox="0 0 24 24">
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  </button>
                </div>
                {errors.password && (
                  <span className="error-message show">{errors.password}</span>
                )}
              </div>

              <button className={`neu-button ${loading ? "loading" : ""}`}>
                <span className="btn-text">Sign Up</span>
                <div className="btn-loader">
                  <div className="neu-spinner"></div>
                </div>
              </button>
            </form>

            <div className="signup-link">
              <p>
                Already have an account? <a href="/login">Login</a>
              </p>
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Register;
