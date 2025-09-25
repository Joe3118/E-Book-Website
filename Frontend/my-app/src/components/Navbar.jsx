import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">logo</div>
        <ul className="nav-links">
          <li><NavLink to="/" className="nav-item">Home</NavLink></li>
          <li><NavLink to="/library" className="nav-item">Library</NavLink></li>
          <li><NavLink to="/categories" className="nav-item">Categories</NavLink></li>
          <li><NavLink to="/my-books" className="nav-item">My Books</NavLink></li>
          <li><NavLink to="/login" className="nav-item">Login</NavLink></li>
          <li><NavLink to="/sign-up" className="nav-item">Sign Up</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}
