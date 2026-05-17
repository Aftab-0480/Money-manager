import { Link } from "react-router-dom";
import "./NotFound.css";

export function NotFound() {
  return (
    <div className="notfound-page">
      <div className="notfound-card">
        <h1 className="notfound-code">404</h1>

        <h2 className="notfound-title">
          Page Not Found
        </h2>

        <p className="notfound-text">
          The page you are looking for does not exist.
        </p>

        <Link to="/dashboard">
          <button className="notfound-btn">
            Go to Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}