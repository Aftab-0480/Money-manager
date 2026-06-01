import { Link } from "react-router-dom";
import { useNavigate } from "react-router";
import "./Navbar.css";
import {useAuth} from "../context/AuthContext"

export function Navbar() {

  const navigate = useNavigate();
  const {logout} = useAuth();
  
  const handleLogout = (e)=>{
    e.preventDefault();
    try{
      logout();
      console.log("you have logged out");
      navigate('/');
    } catch(error){
      console.log(error);
    }
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo"
        onClick={() => navigate("/dashboard")}
        >
        <h2>
          <img
            src="/logo.png"
            alt="Money Manager Logo"
            className="navbar-logo-img"
            style={{ width: "40px", height: "40px", marginRight: "8px", verticalAlign: "middle" }}
            onClick={() => navigate("/dashboard")}
          />
          Money Manager
        </h2>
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

        <button 
        className="logout-btn"
        onClick={handleLogout}
        >Logout</button>
      </div>
    </nav>
  );
}