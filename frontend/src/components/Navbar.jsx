import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// This component shows links and login actions on every page.
export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // This function logs the user out and opens the home page.
  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="nav" aria-label="Main navigation">
      {/* This link is the website brand. */}
      <Link className="brand" to="/">
        <span className="brand-mark">H</span>
        <span>Hubballi-Dharwad Guide</span>
      </Link>
      <div className="nav-links">
        {/* These links take the user to the main pages. */}
        <NavLink end to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Home
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) => (isActive ? "active" : "")}
        >
          Favorites
        </NavLink>
        {user ? (
          <>
            <span className="welcome">Hi, {user.name}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Login
          </NavLink>
        )}
      </div>
    </nav>
  );
}