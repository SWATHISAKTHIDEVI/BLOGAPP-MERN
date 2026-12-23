
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        Blog<span>App.</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`navbar-menu ${menuOpen ? "active" : ""}`}>
        <div className="navbar-links">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/my-blogs" onClick={closeMenu}>My Blogs</Link>
          <Link to="/create-blogs" onClick={closeMenu}>Create Blog</Link>
        </div>

        <div className="navbar-buttons">
          <button
            className="login-btn"
            onClick={() => {
              closeMenu();
              navigate("/login");
            }}
          >
            Login
          </button>

          <button
            className="register-btn"
            onClick={() => {
              closeMenu();
              navigate("/register");
            }}
          >
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
