import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();

  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-5 py-3">
      <Link className="navbar-brand fw-bold fs-3" to="/">
        MedLocator
      </Link>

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

          {/* HOME */}
          <li className="nav-item mx-3">
            <Link className="nav-link fs-5" to="/">
              Home
            </Link>
          </li>

          {/* ---------- PUBLIC NAVBAR ---------- */}
          {!user && (
            <>
              {/* REGISTER BUTTON */}
              <li className="nav-item mx-3">
                <Link className="btn btn-warning fw-bold px-4 py-2" to="/register">
                  Register
                </Link>
              </li>
            </>
          )}

          {/* ---------- USER LOGGED IN ---------- */}
          {user?.role === "user" && (
            <>
              <li className="nav-item mx-3">
                <Link className="nav-link fs-5" to="/profile">Profile</Link>
              </li>

              <li className="nav-item mx-3">
                <button className="btn btn-light fw-bold px-3" onClick={logout}>
                  Logout
                </button>
              </li>
            </>
          )}

          {/* ---------- PHARMACY DASHBOARD ---------- */}
          {user?.role === "pharmacy" && (
            <>
              <li className="nav-item mx-3">
                <Link
                  className="nav-link fs-5"
                  to="/pharmacy/dashboard"
                >
                  Pharmacy Dashboard
                </Link>
              </li>

              <li className="nav-item mx-3">
                <button className="btn btn-light fw-bold px-3" onClick={logout}>
                  Logout
                </button>
              </li>
            </>
          )}

          {/* ---------- NGO DASHBOARD ---------- */}
          {user?.role === "ngo" && (
            <>
              <li className="nav-item mx-3">
                <Link
                  className="nav-link fs-5"
                  to="/ngo/dashboard"
                >
                  NGO Dashboard
                </Link>
              </li>

              <li className="nav-item mx-3">
                <button className="btn btn-light fw-bold px-3" onClick={logout}>
                  Logout
                </button>
              </li>
            </>
          )}

          {/* ---------- ADMIN PANEL ---------- */}
          {user?.role === "admin" && (
            <>
              <li className="nav-item mx-3">
                <Link
                  className="nav-link fs-5"
                  to="/admin/dashboard"
                >
                  Admin Panel
                </Link>
              </li>

              <li className="nav-item mx-3">
                <button className="btn btn-light fw-bold px-3" onClick={logout}>
                  Logout
                </button>
              </li>
            </>
          )}

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
