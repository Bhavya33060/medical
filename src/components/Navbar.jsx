import 'bootstrap/dist/css/bootstrap.min.css';
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const { pathname } = useLocation();

  // Show only ONE BUTTON on login/signup pages
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <nav 
      className="navbar navbar-expand-lg navbar-dark bg-primary w-100 py-3 px-5"
      style={{ margin: 0 }}
    >
      <a className="navbar-brand fw-bold fs-3" href="/">MedLocator</a>

      <button 
        className="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navMenu"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navMenu">
        <ul className="navbar-nav ms-auto">

          {/* Home always visible */}
          <li className="nav-item mx-3">
            <a className="nav-link fs-5" href="/">Home</a>
          </li>

          {isAuthPage ? (
            /* ONE BUTTON ONLY on login/register pages */
            <li className="nav-item mx-3">
              <a className="btn btn-warning fw-bold px-4 py-2" href="/login">
                Login / Signup
              </a>
            </li>
          ) : (
            /* Default navbar for other pages */
            <>
              <li className="nav-item mx-3">
                <a className="nav-link fs-5" href="/login">Login</a>
              </li>
              <li className="nav-item mx-3">
                <a className="btn btn-warning fw-bold px-4 py-2" href="/register">
                  Register
                </a>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
