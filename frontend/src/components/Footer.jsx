
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>Blog<span>App.</span></h2>
          <p>
            Share your thoughts, stories and ideas
            with the world.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/create-blogs">Create Blog</Link>
          <Link to="/my-blogs">My Blogs</Link>
        </div>

        <div className="footer-section">
          <h3>Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: support@blogapp.com</p>
          <p>Thank you for visiting BlogApp!</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 BlogApp. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
