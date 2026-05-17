import { Link } from "react-router-dom";
import "./Navbar.css";

export function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>Money Manager</h2>
      </div>

      <div className="navbar-links">
        <Link to="/dashboard" className="nav-link">
          Dashboard
        </Link>

        <Link to="/transactions" className="nav-link">
          Transactions
        </Link>

        <Link to="/profile" className="nav-link">
          Profile
        </Link>

        <button className="logout-btn">Logout</button>
      </div>
    </nav>
  );
}